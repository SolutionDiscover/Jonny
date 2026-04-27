// src/app/api/orders/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { requireOrganization } from '@/lib/auth';
import { db } from '@/lib/db';
import { orders, events, locations } from '@/drizzle/schema';
import { and, eq, inArray } from 'drizzle-orm';
import { DEV_AUTH_BYPASS, mockDevOrders } from '@/lib/dev-auth';

const VALID_STATUSES = ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED'] as const;

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;
    const body = await request.json();
    const { status } = body;

    if (!VALID_STATUSES.includes(status)) {
      return NextResponse.json({ error: 'Invalid order status' }, { status: 400 });
    }

    if (DEV_AUTH_BYPASS) {
      const order = mockDevOrders.find((entry) => entry.id === params.id) ?? mockDevOrders[0];
      return NextResponse.json({ ...order, id: params.id, status });
    }

    const org = await requireOrganization();

    const [updated] = await db
      .update(orders)
      .set({ status })
      .where(
        and(
          eq(orders.id, params.id),
          inArray(
            orders.locationId,
            db
              .select({ id: locations.id })
              .from(locations)
              .where(eq(locations.organizationId, org.id))
          )
        )
      )
      .returning();

    if (!updated) {
      return NextResponse.json({ error: 'Order not found' }, { status: 404 });
    }

    await db.insert(events).values({
      organizationId: org.id,
      type: 'order_status_changed',
      data: { orderId: params.id, newStatus: status },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json({ error: 'Failed to update order' }, { status: 500 });
  }
}
