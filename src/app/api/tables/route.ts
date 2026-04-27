// src/app/api/tables/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { requireOrganization, requireManagerOrOwner } from '@/lib/auth';
import { db } from '@/lib/db';
import { tables, locations } from '@/drizzle/schema';
import { eq } from 'drizzle-orm';
import { DEV_AUTH_BYPASS, mockDevTable } from '@/lib/dev-auth';

export async function GET() {
  try {
    if (DEV_AUTH_BYPASS) {
      return NextResponse.json([mockDevTable]);
    }

    const org = await requireOrganization();

    // Get tables for organization's locations
    const result = await db
      .select({
        id: tables.id,
        locationId: tables.locationId,
        number: tables.number,
        qrCodeUrl: tables.qrCodeUrl,
      })
      .from(tables)
      .innerJoin(locations, eq(tables.locationId, locations.id))
      .where(eq(locations.organizationId, org.id));

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error fetching tables:', error);
    return NextResponse.json({ error: 'Failed to fetch tables' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (DEV_AUTH_BYPASS) {
      const body = await request.json();
      return NextResponse.json({
        ...mockDevTable,
        id: '00000000-0000-4000-8000-000000000202',
        number: Number(body.number) || 1,
      });
    }

    await requireManagerOrOwner();
    const org = await requireOrganization();
    const body = await request.json();

    if (!body.number) {
      return NextResponse.json({ error: 'Table number is required' }, { status: 400 });
    }

    const [location] = await db
      .select()
      .from(locations)
      .where(eq(locations.organizationId, org.id))
      .limit(1);

    if (!location) {
      return NextResponse.json({ error: 'No location found' }, { status: 400 });
    }

    const [table] = await db
      .insert(tables)
      .values({
        locationId: location.id,
        number: body.number,
      })
      .returning();

    return NextResponse.json(table);
  } catch (error) {
    console.error('Error creating table:', error);
    return NextResponse.json({ error: 'Failed to create table' }, { status: 500 });
  }
}
