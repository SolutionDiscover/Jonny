// src/app/api/billing/checkout/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { requireOrganization } from '@/lib/auth';
import { stripe, PLANS, ONBOARDING_PRICE_ID } from '@/lib/stripe';
import { DEV_AUTH_BYPASS } from '@/lib/dev-auth';

interface CheckoutLineItem {
  price: string;
  quantity: number;
}

export async function POST(request: NextRequest) {
  try {
    const org = await requireOrganization();

    if (DEV_AUTH_BYPASS) {
      return NextResponse.json({ url: '/dashboard/billing?success=true&dev_bypass=true' });
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json({ error: 'Stripe is not configured for this environment' }, { status: 503 });
    }

    const body = await request.json();
    const { planType, includeOnboardingFee = false } = body;

    if (!PLANS[planType as keyof typeof PLANS]) {
      return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
    }

    const plan = PLANS[planType as keyof typeof PLANS];
    if (!plan.stripeId) {
      return NextResponse.json({ error: 'Selected plan is unavailable' }, { status: 500 });
    }

    const lineItems: CheckoutLineItem[] = [
      {
        price: plan.stripeId,
        quantity: 1,
      },
    ];

    if (includeOnboardingFee) {
      if (!ONBOARDING_PRICE_ID) {
        return NextResponse.json({ error: 'Onboarding fee is unavailable' }, { status: 500 });
      }
      lineItems.push({
        price: ONBOARDING_PRICE_ID,
        quantity: 1,
      });
    }

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: lineItems,
      mode: 'subscription',
      success_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing?success=true`,
      cancel_url: `${process.env.NEXT_PUBLIC_APP_URL}/dashboard/billing?canceled=true`,
      client_reference_id: org.id,
      metadata: {
        organizationId: org.id,
        planType,
      },
      subscription_data: {
        trial_period_days: 14,
        metadata: {
          organizationId: org.id,
          planType,
        },
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error('Error creating checkout session:', error);
    return NextResponse.json({ error: 'Failed to create checkout' }, { status: 500 });
  }
}
