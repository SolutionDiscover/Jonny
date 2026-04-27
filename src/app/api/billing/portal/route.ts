// src/app/api/billing/portal/route.ts
import { NextResponse } from 'next/server';
import { requireOrganization } from '@/lib/auth';
import { stripe } from '@/lib/stripe';
import { db } from '@/lib/db';
import { organizations } from '@/drizzle/schema';
import { eq } from 'drizzle-orm';
import { DEV_AUTH_BYPASS } from '@/lib/dev-auth';

export async function POST() {
  try {
    const org = await requireOrganization();

    if (DEV_AUTH_BYPASS) {
      return NextResponse.json({ url: '/dashboard/billing?dev_portal=true' });
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({ error: 'Stripe is not configured for this environment' }, { status: 503 });
    }

    // Get organization with stripe ID
    const [organization] = await db
      .select()
      .from(organizations)
      .where(eq(organizations.id, org.id));

    if (!organization?.stripeId) {
      return NextResponse.json({ error: 'No subscription found' }, { status: 400 });
    }

    // Create portal session
    const session = await stripe.billingPortal.sessions.create({
      customer: organization.stripeId,
      return_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing`,
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Error creating portal session:', error);
    return NextResponse.json({ error: 'Failed to create portal' }, { status: 500 });
  }
}
