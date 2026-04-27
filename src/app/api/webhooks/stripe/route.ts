// src/app/api/webhooks/stripe/route.ts
import { NextRequest, NextResponse } from 'next/server';
import { headers } from 'next/headers';
import { stripe } from '@/lib/stripe';
import { db } from '@/lib/db';
import { organizations, subscriptions } from '@/drizzle/schema';
import { eq } from 'drizzle-orm';
import type Stripe from 'stripe';
import { PaymentAttemptService } from '@/lib/services/payment-attempt-service';

interface StripeSubscriptionLike {
  id: string;
  customer: string | { id: string } | null;
  status: string;
  current_period_start?: number;
  current_period_end?: number;
  cancel_at_period_end?: boolean;
  metadata?: {
    organizationId?: string;
    planType?: string;
  };
  items?: {
    data?: Array<{
      price?: {
        id?: string;
      };
    }>;
  };
}

interface StripeInvoiceLike {
  id: string;
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.text();
    const headersList = await headers();
    const sig = headersList.get('stripe-signature');

    if (!sig) {
      return NextResponse.json({ error: 'No signature' }, { status: 400 });
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, sig, process.env.STRIPE_WEBHOOK_SECRET!);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    switch (event.type) {
      case 'checkout.session.completed':
        await handleCheckoutCompleted(event.data.object as Stripe.Checkout.Session);
        break;
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
        await handleSubscriptionUpdated(event.data.object as StripeSubscriptionLike);
        break;
      case 'customer.subscription.deleted':
        await handleSubscriptionDeleted(event.data.object as StripeSubscriptionLike);
        break;
      case 'invoice.payment_succeeded':
        await handlePaymentSucceeded(event.data.object as StripeInvoiceLike);
        break;
      case 'invoice.payment_failed':
        await handlePaymentFailed(event.data.object as StripeInvoiceLike);
        break;
      case 'payment_intent.succeeded':
        await handleGuestPaymentIntentSucceeded(event.data.object as Stripe.PaymentIntent);
        break;
      case 'payment_intent.payment_failed':
        await handleGuestPaymentIntentFailed(event.data.object as Stripe.PaymentIntent);
        break;
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    return NextResponse.json({ error: 'Webhook handler failed' }, { status: 500 });
  }
}

async function handleCheckoutCompleted(session: Stripe.Checkout.Session) {
  const orgId = session.client_reference_id;
  if (!orgId) return;
  const customerId = getStripeId(session.customer);

  // Update organization with Stripe customer ID
  if (customerId) {
    await db
      .update(organizations)
      .set({ stripeId: customerId })
      .where(eq(organizations.id, orgId));
  }

  const subscriptionId = typeof session.subscription === 'string' ? session.subscription : session.subscription?.id;
  if (subscriptionId) {
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    await handleSubscriptionUpdated(subscription as unknown as StripeSubscriptionLike, orgId);
  }
}

async function handleSubscriptionUpdated(subscription: StripeSubscriptionLike, fallbackOrgId?: string) {
  const customerId = getStripeId(subscription.customer);
  const organizationId = subscription.metadata?.organizationId || fallbackOrgId;

  const [org] = organizationId
    ? await db.select().from(organizations).where(eq(organizations.id, organizationId)).limit(1)
    : customerId
      ? await db.select().from(organizations).where(eq(organizations.stripeId, customerId)).limit(1)
      : [];

  if (!org) return;
  if (customerId && org.stripeId !== customerId) {
    await db.update(organizations).set({ stripeId: customerId }).where(eq(organizations.id, org.id));
  }

  // Update or create subscription record
  await db
    .insert(subscriptions)
    .values({
      organizationId: org.id,
      stripeId: subscription.id,
      plan: getPlanType(subscription),
      status: subscription.status,
      currentPeriodStart: toDate(subscription.current_period_start),
      currentPeriodEnd: toDate(subscription.current_period_end),
      cancelAtPeriodEnd: Boolean(subscription.cancel_at_period_end),
    })
    .onConflictDoUpdate({
      target: subscriptions.stripeId,
      set: {
        plan: getPlanType(subscription),
        status: subscription.status,
        currentPeriodStart: toDate(subscription.current_period_start),
        currentPeriodEnd: toDate(subscription.current_period_end),
        cancelAtPeriodEnd: Boolean(subscription.cancel_at_period_end),
      },
    });
}

async function handleSubscriptionDeleted(subscription: StripeSubscriptionLike) {
  await db
    .update(subscriptions)
    .set({ status: 'canceled' })
    .where(eq(subscriptions.stripeId, subscription.id));
}

async function handlePaymentSucceeded(invoice: StripeInvoiceLike) {
  // Track successful payment
  console.log('Payment succeeded:', invoice.id);
}

async function handlePaymentFailed(invoice: StripeInvoiceLike) {
  // Track failed payment
  console.log('Payment failed:', invoice.id);
}

async function handleGuestPaymentIntentSucceeded(intent: Stripe.PaymentIntent) {
  if (intent.metadata?.source !== 'guest_table_payment') return;
  await PaymentAttemptService.markSucceededFromPaymentIntent(intent);
}

async function handleGuestPaymentIntentFailed(intent: Stripe.PaymentIntent) {
  if (intent.metadata?.source !== 'guest_table_payment') return;
  await PaymentAttemptService.markFailedFromPaymentIntent(intent);
}

function getStripeId(value: string | { id: string } | null | undefined) {
  if (!value) return null;
  return typeof value === 'string' ? value : value.id;
}

function getPlanType(subscription: StripeSubscriptionLike) {
  if (subscription.metadata?.planType) return subscription.metadata.planType;
  const priceId = subscription.items?.data?.[0]?.price?.id;
  return priceId === process.env.STRIPE_STARTER_PRICE_ID ? 'starter' : 'pro';
}

function toDate(timestamp: number | undefined) {
  return timestamp ? new Date(timestamp * 1000) : null;
}
