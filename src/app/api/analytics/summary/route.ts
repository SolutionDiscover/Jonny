// src/app/api/analytics/summary/route.ts
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { events } from '@/drizzle/schema';
import { requireOrganization } from '@/lib/auth';
import { eq } from 'drizzle-orm';
import { DEV_AUTH_BYPASS, mockDevEvents } from '@/lib/dev-auth';

export async function GET() {
  try {
    if (DEV_AUTH_BYPASS) {
      const typeCounts = Object.entries(
        mockDevEvents.reduce((counts: Record<string, number>, event) => {
          counts[event.type] = (counts[event.type] || 0) + 1;
          return counts;
        }, {})
      )
        .map(([type, count]) => ({ type, count }))
        .sort((a, b) => a.type.localeCompare(b.type));

      return NextResponse.json({
        totalEvents: mockDevEvents.length,
        typeCounts,
      });
    }

    const org = await requireOrganization();

    const eventsList = await db
      .select()
      .from(events)
      .where(eq(events.organizationId, org.id))
      .limit(1000);

    const totalEvents = eventsList.length;
    const typeCounts = Object.entries(
      eventsList.reduce((counts: Record<string, number>, event) => {
        counts[event.type] = (counts[event.type] || 0) + 1;
        return counts;
      }, {} as Record<string, number>)
    )
      .map(([type, count]) => ({ type, count }))
      .sort((a, b) => a.type.localeCompare(b.type));

    return NextResponse.json({
      totalEvents,
      typeCounts,
    });
  } catch (error) {
    console.error('Failed to fetch analytics summary:', error);
    return NextResponse.json({ error: 'Failed to fetch analytics summary' }, { status: 500 });
  }
}
