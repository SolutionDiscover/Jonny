// src/app/api/tables/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { requireOrganization } from '@/lib/auth';
import { db } from '@/lib/db';
import { locations, tables } from '@/drizzle/schema';
import { and, eq, inArray } from 'drizzle-orm';
import { DEV_AUTH_BYPASS, mockDevTable } from '@/lib/dev-auth';

export async function PATCH(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const params = await context.params;
    if (DEV_AUTH_BYPASS) {
      const body = await request.json();
      return NextResponse.json({
        ...mockDevTable,
        id: params.id,
        qrCodeUrl: body.qrCodeUrl,
      });
    }

    const org = await requireOrganization();
    const body = await request.json();

    if (typeof body.qrCodeUrl !== 'string' || !body.qrCodeUrl) {
      return NextResponse.json({ error: 'QR code URL is required' }, { status: 400 });
    }

    const [updated] = await db
      .update(tables)
      .set({ qrCodeUrl: body.qrCodeUrl })
      .where(
        and(
          eq(tables.id, params.id),
          inArray(
            tables.locationId,
            db
              .select({ id: locations.id })
              .from(locations)
              .where(eq(locations.organizationId, org.id))
          )
        )
      )
      .returning();

    if (!updated) {
      return NextResponse.json({ error: 'Table not found' }, { status: 404 });
    }

    return NextResponse.json(updated);
  } catch (error) {
    console.error('Error updating table:', error);
    return NextResponse.json({ error: 'Failed to update table' }, { status: 500 });
  }
}
