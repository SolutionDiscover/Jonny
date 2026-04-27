// src/app/api/billing/subscription/route.ts
import { NextResponse } from 'next/server';
import { requireOrganization } from '@/lib/auth';
import { db } from '@/lib/db';
import { subscriptions } from '@/drizzle/schema';
import { eq } from 'drizzle-orm';
import { DEV_AUTH_BYPASS, mockDevOrganization } from '@/lib/dev-auth';

export async function GET() {
  try {
    if (DEV_AUTH_BYPASS) {
      return NextResponse.json({
        id: '00000000-0000-4000-8000-000000000301',
        organizationId: mockDevOrganization.id,
        stripeId: 'sub_dev_bypass',
        plan: 'pro',
        status: 'trialing',
        currentPeriodStart: new Date('2026-04-01T00:00:00.000Z'),
        currentPeriodEnd: new Date('2026-04-15T00:00:00.000Z'),
        cancelAtPeriodEnd: false,
        trialEndsAt: new Date('2026-04-15T00:00:00.000Z'),
      });
    }

    const org = await requireOrganization();

    const [subscription] = await db
      .select()
      .from(subscriptions)
      .where(eq(subscriptions.organizationId, org.id))
      .limit(1);

    return NextResponse.json(subscription || null);
  } catch (error) {
    console.error('Error fetching subscription:', error);
    return NextResponse.json({ error: 'Failed to fetch subscription' }, { status: 500 });
  }
}
