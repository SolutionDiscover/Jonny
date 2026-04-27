// src/app/api/menus/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { requireOrganization, requireManagerOrOwner } from '@/lib/auth';
import { db } from '@/lib/db';
import { menus, menuSections, menuItems, locations } from '@/drizzle/schema';
import { eq, and } from 'drizzle-orm';
import { DEV_AUTH_BYPASS, mockDevMenus } from '@/lib/dev-auth';

interface MenuResponse {
  id: string;
  name: string;
  sections: MenuSectionResponse[];
}

interface MenuSectionResponse {
  id: string;
  name: string | null;
  items: MenuItemResponse[];
}

interface MenuItemResponse {
  id: string;
  name: string | null;
  description: string | null;
  price: number | null;
  isAvailable: boolean | null;
}

export async function GET() {
  try {
    if (DEV_AUTH_BYPASS) {
      return NextResponse.json(mockDevMenus);
    }

    const org = await requireOrganization();

    const rows = await db
      .select({
        menuId: menus.id,
        menuName: menus.name,
        sectionId: menuSections.id,
        sectionName: menuSections.name,
        itemId: menuItems.id,
        itemName: menuItems.name,
        itemDescription: menuItems.description,
        itemPrice: menuItems.price,
        itemAvailable: menuItems.isAvailable,
      })
      .from(menus)
      .innerJoin(locations, eq(menus.locationId, locations.id))
      .leftJoin(menuSections, eq(menus.id, menuSections.menuId))
      .leftJoin(menuItems, eq(menuSections.id, menuItems.sectionId))
      .where(and(eq(locations.organizationId, org.id), eq(menus.isActive, true)))
      .orderBy(menuSections.order, menuItems.name);

    const menuMap = new Map<string, MenuResponse>();
    rows.forEach((row) => {
      if (!menuMap.has(row.menuId)) {
        menuMap.set(row.menuId, {
          id: row.menuId,
          name: row.menuName,
          sections: [],
        });
      }
      const menu = menuMap.get(row.menuId);
      if (!row.sectionId) return;
      if (!menu) return;

      let section = menu.sections.find((entry) => entry.id === row.sectionId);
      if (!section) {
        section = {
          id: row.sectionId,
          name: row.sectionName,
          items: [],
        };
        menu.sections.push(section);
      }
      if (row.itemId) {
        section.items.push({
          id: row.itemId,
          name: row.itemName,
          description: row.itemDescription,
          price: row.itemPrice,
          isAvailable: row.itemAvailable,
        });
      }
    });

    return NextResponse.json(Array.from(menuMap.values()));
  } catch (error) {
    console.error('Error fetching menus:', error);
    return NextResponse.json({ error: 'Failed to fetch menus' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    if (DEV_AUTH_BYPASS) {
      const body = await request.json();
      return NextResponse.json({
        id: '00000000-0000-4000-8000-000000000502',
        name: body.name || 'New menu',
        sections: [],
      });
    }

    await requireManagerOrOwner();
    const org = await requireOrganization();
    const body = await request.json();

    if (!body.name) {
      return NextResponse.json({ error: 'Menu name is required' }, { status: 400 });
    }

    const [location] = await db
      .select()
      .from(locations)
      .where(eq(locations.organizationId, org.id))
      .limit(1);

    if (!location) {
      return NextResponse.json({ error: 'No location found' }, { status: 400 });
    }

    const [menu] = await db
      .insert(menus)
      .values({
        locationId: location.id,
        name: body.name,
      })
      .returning();

    return NextResponse.json(menu);
  } catch (error) {
    console.error('Error creating menu:', error);
    return NextResponse.json({ error: 'Failed to create menu' }, { status: 500 });
  }
}
