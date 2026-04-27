// src/app/api/orders/route.ts
import { NextResponse } from 'next/server';
import { requireOrganization } from '@/lib/auth';
import { db } from '@/lib/db';
import { orders, locations, orderItems, menuItems, tables } from '@/drizzle/schema';
import { eq, desc } from 'drizzle-orm';
import { DEV_AUTH_BYPASS, mockDevOrders } from '@/lib/dev-auth';

export async function GET() {
  try {
    if (DEV_AUTH_BYPASS) {
      return NextResponse.json(mockDevOrders);
    }

    const org = await requireOrganization();

    const result = await db
      .select({
        id: orders.id,
        status: orders.status,
        total: orders.total,
        createdAt: orders.createdAt,
        tableId: orders.tableId,
        tableNumber: tables.number,
        itemId: orderItems.id,
        itemQuantity: orderItems.quantity,
        menuItemName: menuItems.name,
        menuItemPrice: menuItems.price,
      })
      .from(orders)
      .innerJoin(locations, eq(orders.locationId, locations.id))
      .leftJoin(tables, eq(orders.tableId, tables.id))
      .leftJoin(orderItems, eq(orders.id, orderItems.orderId))
      .leftJoin(menuItems, eq(orderItems.itemId, menuItems.id))
      .where(eq(locations.organizationId, org.id))
      .orderBy(desc(orders.createdAt));

    const orderMap = new Map<string, {
      id: string;
      status: string;
      total: number;
      createdAt: Date;
      tableId: string | null;
      tableNumber: number | null;
      items: Array<{
        id: string;
        quantity: number;
        menuItem: { name: string; price: number } | null;
      }>;
    }>();

    for (const row of result) {
      if (!orderMap.has(row.id)) {
        orderMap.set(row.id, {
          id: row.id,
          status: row.status,
          total: row.total,
          createdAt: row.createdAt,
          tableId: row.tableId,
          tableNumber: row.tableNumber,
          items: [],
        });
      }

      if (row.itemId && row.itemQuantity) {
        orderMap.get(row.id)?.items.push({
          id: row.itemId,
          quantity: row.itemQuantity,
          menuItem: row.menuItemName && row.menuItemPrice !== null
            ? { name: row.menuItemName, price: row.menuItemPrice }
            : null,
        });
      }
    }

    return NextResponse.json(Array.from(orderMap.values()));
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}

export async function POST() {
  return NextResponse.json(
    { error: 'Use /api/ordering/orders for guest order submission' },
    { status: 405 }
  );
}
