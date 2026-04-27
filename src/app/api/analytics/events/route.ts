// src/app/api/analytics/events/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { events, locations } from '@/drizzle/schema';
import { requireOrganization } from '@/lib/auth';
import { and, eq } from 'drizzle-orm';
import { DEV_AUTH_BYPASS, mockDevEvents } from '@/lib/dev-auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { type, data, locationId } = body;

    if (!type || !locationId) {
      return NextResponse.json({ error: 'type and locationId are required' }, { status: 400 });
    }

    if (DEV_AUTH_BYPASS) {
      return NextResponse.json({ success: true, mocked: true });
    }

    const [location] = await db
      .select({ organizationId: locations.organizationId })
      .from(locations)
      .where(eq(locations.id, locationId))
      .limit(1);

    if (!location) {
      return NextResponse.json({ error: 'Invalid location' }, { status: 400 });
    }

    await db.insert(events).values({
      organizationId: location.organizationId,
      type,
      data,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error tracking event:', error);
    return NextResponse.json({ error: 'Failed to track event' }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  try {
    if (DEV_AUTH_BYPASS) {
      const { searchParams } = new URL(request.url);
      const type = searchParams.get('type');
      return NextResponse.json(
        type ? mockDevEvents.filter((event) => event.type === type) : mockDevEvents
      );
    }

    const org = await requireOrganization();
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type');

    const result = await db
      .select()
      .from(events)
      .where(type ? and(eq(events.organizationId, org.id), eq(events.type, type)) : eq(events.organizationId, org.id))
      .limit(100);
    return NextResponse.json(result);
  } catch (error) {
    console.error('Error fetching events:', error);
    return NextResponse.json({ error: 'Failed to fetch events' }, { status: 500 });
  }
}
