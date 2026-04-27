// src/app/api/ordering/orders/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { menuItems, menuSections, menus, orders, orderItems, events, locations, tables, subscriptions } from '@/drizzle/schema';
import { eq, and, desc } from 'drizzle-orm';
import { TableSessionService, resolveTableSessionForOrdering } from '@/lib/services/table-session-service';
import {
  DEV_AUTH_BYPASS,
  MOCK_DEV_LOCATION_ID,
  MOCK_DEV_TABLE_ID,
  mockDevMenuItems,
} from '@/lib/dev-auth';

interface OrderRequestItem {
  itemId: string;
  quantity: number;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { locationId, tableId, tableSessionId, items, total } = body;
    const requestedLocationId = typeof locationId === 'string' ? locationId : null;
    const requestedTableId = typeof tableId === 'string' ? tableId : null;
    const requestedTableSessionId = typeof tableSessionId === 'string' ? tableSessionId : null;

    if (!requestedLocationId || !items || !Array.isArray(items) || items.length === 0) {
      return NextResponse.json({ error: 'locationId and items are required' }, { status: 400 });
    }

    if (DEV_AUTH_BYPASS) {
      if (requestedLocationId !== MOCK_DEV_LOCATION_ID || (requestedTableId && requestedTableId !== MOCK_DEV_TABLE_ID)) {
        return NextResponse.json({ error: 'Invalid mock ordering context' }, { status: 400 });
      }

      const priceMap = new Map(mockDevMenuItems.map((item) => [item.id, item.price]));
      const expectedTotal = (items as OrderRequestItem[]).reduce((sum, item) => {
        return sum + (priceMap.get(item.itemId) ?? 0) * item.quantity;
      }, 0);

      if (typeof total !== 'number' || total !== expectedTotal) {
        return NextResponse.json({ error: 'Order total does not match item prices' }, { status: 400 });
      }

      return NextResponse.json({
        id: `dev_order_${Date.now()}`,
        locationId: requestedLocationId,
        tableId: requestedTableId,
        tableSessionId: requestedTableSessionId ?? `dev_table_session_${MOCK_DEV_TABLE_ID}`,
        status: 'PENDING',
        total,
        createdAt: new Date().toISOString(),
      });
    }

    const [location] = await db
      .select()
      .from(locations)
      .where(eq(locations.id, requestedLocationId))
      .limit(1);

    if (!location) {
      return NextResponse.json({ error: 'Invalid location' }, { status: 400 });
    }

    if (requestedTableId) {
      const [table] = await db
        .select()
        .from(tables)
        .where(eq(tables.id, requestedTableId))
        .limit(1);

      if (!table || table.locationId !== requestedLocationId) {
        return NextResponse.json({ error: 'Invalid table' }, { status: 400 });
      }
    }

    const itemRows = await db
      .select({ id: menuItems.id, price: menuItems.price })
      .from(menuItems)
      .innerJoin(menuSections, eq(menuItems.sectionId, menuSections.id))
      .innerJoin(menus, eq(menuSections.menuId, menus.id))
      .where(and(eq(menuItems.isAvailable, true), eq(menus.locationId, requestedLocationId)));

    const priceMap = new Map(itemRows.map((item) => [item.id, item.price]));
    let expectedTotal = 0;

    for (const item of items as OrderRequestItem[]) {
      const unitPrice = priceMap.get(item.itemId);
      if (unitPrice === undefined) {
        return NextResponse.json({ error: 'Invalid menu item' }, { status: 400 });
      }
      if (!Number.isInteger(item.quantity) || item.quantity <= 0) {
        return NextResponse.json({ error: 'Item quantity must be positive' }, { status: 400 });
      }
      expectedTotal += unitPrice * item.quantity;
    }

    if (typeof total !== 'number' || total !== expectedTotal) {
      return NextResponse.json({ error: 'Order total does not match item prices' }, { status: 400 });
    }

    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.organizationId, location.organizationId))
      .orderBy(desc(subscriptions.currentPeriodStart))
      .limit(1);

    if (subscription && ['past_due', 'unpaid', 'canceled', 'incomplete', 'incomplete_expired'].includes(subscription.status)) {
      return NextResponse.json({ error: 'Ordering is disabled while subscription is inactive' }, { status: 403 });
    }

    const tableSession = await resolveTableSessionForOrdering({
      organizationId: location.organizationId,
      locationId: requestedLocationId,
      tableId: requestedTableId,
      tableSessionId: requestedTableSessionId,
    });

    const orderValues: typeof orders.$inferInsert = {
      locationId: requestedLocationId,
      tableId: requestedTableId,
      status: 'PENDING',
      total,
      ...(tableSession ? { tableSessionId: tableSession.id } : {}),
    };

    const [order] = await db.insert(orders).values(orderValues).returning();

    await db.insert(orderItems).values(
      (items as OrderRequestItem[]).map((item) => ({
        orderId: order.id,
        itemId: item.itemId,
        quantity: item.quantity,
      }))
    );

    await TableSessionService.safelyRecordOrderTotal(tableSession?.id, total);

    await db.insert(events).values({
      organizationId: location.organizationId,
      type: 'order_submitted',
      data: { orderId: order.id, tableSessionId: tableSession?.id ?? null, total, itemCount: items.length },
    });

    return NextResponse.json(order);
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
  }
}
