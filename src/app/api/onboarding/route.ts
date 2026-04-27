// src/app/api/onboarding/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import QRCode from 'qrcode';
import { db } from '@/lib/db';
import { organizations, users, memberships, locations, menus, menuSections, menuItems, tables } from '@/drizzle/schema';
import { eq } from 'drizzle-orm';
import { DEV_AUTH_BYPASS, mockDevUser } from '@/lib/dev-auth';

export async function POST(request: NextRequest) {
  try {
    const { userId: clerkUserId } = DEV_AUTH_BYPASS ? { userId: mockDevUser.id } : await auth();
    const userId = clerkUserId;
    if (!userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const {
      restaurantName,
      locationName,
      locationAddress,
      cuisine,
      currency,
      menuName,
      itemName,
      itemPrice,
      tableNumber,
    } = body;

    if (!restaurantName || !locationName || !locationAddress || !currency || !menuName || !itemName || !itemPrice || !tableNumber) {
      return NextResponse.json({ error: 'All fields are required' }, { status: 400 });
    }

    if (DEV_AUTH_BYPASS) {
      return NextResponse.json({
        success: true,
        mocked: true,
        organizationId: mockDevUser.organizationId,
        locationId: '00000000-0000-4000-8000-000000000101',
        tableId: '00000000-0000-4000-8000-000000000201',
      });
    }

    const existingUser = await db
      .select()
      .from(users)
      .where(eq(users.id, userId))
      .limit(1);

    if (existingUser.length > 0) {
      return NextResponse.json(
        {
          code: 'ORGANIZATION_ALREADY_EXISTS',
          error: 'This account is already set up. Open your dashboard to continue.',
        },
        { status: 409 }
      );
    }

    const clerkUser = DEV_AUTH_BYPASS ? null : await currentUser();
    const email = DEV_AUTH_BYPASS
      ? mockDevUser.email
      : clerkUser?.primaryEmailAddress?.emailAddress || `${userId}@clerk.local`;

    const [org] = await db
      .insert(organizations)
      .values({
        name: restaurantName,
        currency,
      })
      .returning();

    await db.insert(users).values({
      id: userId,
      email,
      role: 'OWNER',
      organizationId: org.id,
    });

    await db.insert(memberships).values({
      userId,
      organizationId: org.id,
      role: 'OWNER',
    });

    const [location] = await db
      .insert(locations)
      .values({
        organizationId: org.id,
        name: locationName,
        address: locationAddress,
        cuisine,
      })
      .returning();

    const [menu] = await db
      .insert(menus)
      .values({
        locationId: location.id,
        name: menuName,
      })
      .returning();

    const [section] = await db
      .insert(menuSections)
      .values({
        menuId: menu.id,
        name: cuisine || 'Main',
        order: 1,
      })
      .returning();

    await db.insert(menuItems).values({
      sectionId: section.id,
      name: itemName,
      description: `Chef's recommendation`,
      price: Number(itemPrice),
      isAvailable: true,
    });

    const [table] = await db.insert(tables).values({
      locationId: location.id,
      number: Number(tableNumber),
    }).returning();

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000';
    const qrCodeUrl = await QRCode.toDataURL(`${appUrl}/ordering/${location.id}/${table.id}`, {
      margin: 2,
      width: 200,
    });

    await db
      .update(tables)
      .set({ qrCodeUrl })
      .where(eq(tables.id, table.id));

    return NextResponse.json({
      success: true,
      organizationId: org.id,
      locationId: location.id,
      tableId: table.id,
    });
  } catch (error) {
    console.error('Error during onboarding:', error);
    return NextResponse.json({ error: 'Failed to complete onboarding' }, { status: 500 });
  }
}
