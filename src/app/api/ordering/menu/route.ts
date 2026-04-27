// src/app/api/ordering/menu/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { menuItems, menuSections, menus, locations, tables } from '@/drizzle/schema';
import { eq, and } from 'drizzle-orm';
import { TableSessionService, resolveTableSessionForOrdering } from '@/lib/services/table-session-service';
import {
  DEV_AUTH_BYPASS,
  MOCK_DEV_LOCATION_ID,
  MOCK_DEV_TABLE_ID,
  mockDevMenuItems,
} from '@/lib/dev-auth';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const locationId = searchParams.get('locationId');
    const tableId = searchParams.get('tableId');
    const requestedGuestSessionId = searchParams.get('guestSessionId');
    const includeSession = searchParams.get('includeSession') === '1';

    if (!locationId) {
      return NextResponse.json({ error: 'locationId required' }, { status: 400 });
    }

    if (DEV_AUTH_BYPASS) {
      if (locationId !== MOCK_DEV_LOCATION_ID) {
        return NextResponse.json({ error: 'Invalid mock location' }, { status: 400 });
      }
      if (tableId && tableId !== MOCK_DEV_TABLE_ID) {
        return NextResponse.json({ error: 'Invalid mock table' }, { status: 400 });
      }
      if (includeSession) {
        return NextResponse.json({
          items: mockDevMenuItems,
          tableSessionId: `dev_table_session_${MOCK_DEV_TABLE_ID}`,
          guestSessionId: `dev_guest_session_${Date.now()}`,
        });
      }
      return NextResponse.json(mockDevMenuItems);
    }

    const [location] = await db
      .select()
      .from(locations)
      .where(eq(locations.id, locationId))
      .limit(1);

    if (!location) {
      return NextResponse.json({ error: 'Invalid location' }, { status: 400 });
    }

    if (tableId) {
      const [table] = await db
        .select()
        .from(tables)
        .where(eq(tables.id, tableId))
        .limit(1);

      if (!table || table.locationId !== locationId) {
        return NextResponse.json({ error: 'Invalid table or location' }, { status: 400 });
      }
    }

    const tableSession = includeSession
      ? await resolveTableSessionForOrdering({
          organizationId: location.organizationId,
          locationId,
          tableId,
        })
      : null;

    let guestSessionId: string | null = null;
    if (tableSession) {
      try {
        const guestSession = await TableSessionService.touchOrCreateGuestSession(
          tableSession.id,
          requestedGuestSessionId
        );
        guestSessionId = guestSession.id;
      } catch (error) {
        console.error('Guest session creation failed; continuing without guest session:', error);
      }
    }

    const result = await db
      .select({
        id: menuItems.id,
        name: menuItems.name,
        price: menuItems.price,
        description: menuItems.description,
        section: menuSections.name,
        isAvailable: menuItems.isAvailable,
      })
      .from(menuItems)
      .innerJoin(menuSections, eq(menuItems.sectionId, menuSections.id))
      .innerJoin(menus, eq(menuSections.menuId, menus.id))
      .innerJoin(locations, eq(menus.locationId, locations.id))
      .where(and(eq(locations.id, locationId), eq(menuItems.isAvailable, true)));

    if (includeSession) {
      return NextResponse.json({
        items: result,
        tableSessionId: tableSession?.id ?? null,
        guestSessionId,
      });
    }

    return NextResponse.json(result);
  } catch (error) {
    console.error('Error fetching menu:', error);
    return NextResponse.json({ error: 'Failed to fetch menu' }, { status: 500 });
  }
}
