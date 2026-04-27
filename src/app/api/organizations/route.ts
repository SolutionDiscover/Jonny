// src/app/api/organizations/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { auth, currentUser } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { organizations, users, memberships } from '@/drizzle/schema';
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
    const { name } = body;

    if (DEV_AUTH_BYPASS) {
      return NextResponse.json({
        id: mockDevUser.organizationId,
        name: name || mockDevUser.businessName,
        stripeId: null,
        currency: 'GBP',
        createdAt: new Date('2026-01-01T00:00:00.000Z'),
      });
    }

    // Check if user already has an organization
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

    // Create organization
    const [org] = await db
      .insert(organizations)
      .values({ name })
      .returning();

    // Create user record
    await db.insert(users).values({
      id: userId,
      email,
      role: 'OWNER',
      organizationId: org.id,
    });

    // Create membership
    await db.insert(memberships).values({
      userId,
      organizationId: org.id,
      role: 'OWNER',
    });

    return NextResponse.json(org);
  } catch (error) {
    console.error('Error creating organization:', error);
    return NextResponse.json({ error: 'Failed to create organization' }, { status: 500 });
  }
}
