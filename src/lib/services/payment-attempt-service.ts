import { and, desc, eq, inArray, sql } from 'drizzle-orm';
import type Stripe from 'stripe';
import { db } from '@/lib/db';
import { stripe } from '@/lib/stripe';
import {
  guestSessions,
  locationPaymentSettings,
  orders,
  paymentAttempts,
  tableSessions,
} from '@/drizzle/schema';
import { TipCalculationService } from '@/lib/services/tip-calculation-service';

const NEW_PAYMENT_FLOW_ENABLED = process.env.NEW_PAYMENT_FLOW_ENABLED === 'true';
const PAYMENT_ELEMENT_FLOW_ENABLED = process.env.PAYMENT_ELEMENT_FLOW_ENABLED === 'true';

const PAYABLE_TABLE_SESSION_STATUSES = [
  'ordering',
  'waiting_payment',
  'partially_paid',
  'needs_staff',
] as const;

export interface BillSummary {
  tableSessionId: string;
  organizationId: string;
  locationId: string;
  currency: string;
  subtotalAmount: number;
  serviceChargeAmount: number;
  paidAmount: number;
  remainingAmount: number;
  serviceChargeLabel: string;
  tipsEnabled: boolean;
  tipOptions: number[];
  roundUpEnabled: boolean;
}

export interface CreatePaymentSessionInput {
  tableSessionId: string;
  guestSessionId?: string | null;
  tipPercentage?: number | null;
  customTipAmount?: number | null;
  roundUp?: boolean;
  idempotencyKey?: string | null;
}

export class PaymentAttemptService {
  static isEnabled() {
    return NEW_PAYMENT_FLOW_ENABLED && PAYMENT_ELEMENT_FLOW_ENABLED;
  }

  static async getBill(tableSessionId: string): Promise<BillSummary | null> {
    const [session] = await db
      .select({
        id: tableSessions.id,
        organizationId: tableSessions.organizationId,
        locationId: tableSessions.locationId,
        status: tableSessions.status,
      })
      .from(tableSessions)
      .where(eq(tableSessions.id, tableSessionId))
      .limit(1);

    if (!session) return null;

    const settings = await this.getOrCreatePaymentSettings(session.organizationId, session.locationId);
    const subtotalAmount = await this.calculateOrderSubtotal(tableSessionId);
    const paidAmount = await this.calculatePaidAmount(tableSessionId);
    const serviceChargeAmount = settings.serviceChargeEnabled
      ? Math.round(subtotalAmount * (settings.serviceChargePercentageBps / 10_000))
      : 0;
    const grossDue = subtotalAmount + serviceChargeAmount;
    const remainingAmount = Math.max(0, grossDue - paidAmount);

    return {
      tableSessionId,
      organizationId: session.organizationId,
      locationId: session.locationId,
      currency: 'GBP',
      subtotalAmount,
      serviceChargeAmount,
      paidAmount,
      remainingAmount,
      serviceChargeLabel: settings.serviceChargeLabel,
      tipsEnabled: settings.tipsEnabled,
      tipOptions: settings.defaultTipOptions,
      roundUpEnabled: settings.roundUpEnabled,
    };
  }

  static async createPaymentSession(input: CreatePaymentSessionInput) {
    if (!this.isEnabled()) {
      return { error: 'New payment flow is disabled', status: 404 as const };
    }

    if (!process.env.STRIPE_SECRET_KEY) {
      return { error: 'Stripe is not configured for this environment', status: 503 as const };
    }

    const bill = await this.getBill(input.tableSessionId);
    if (!bill) return { error: 'Table session not found', status: 404 as const };
    if (bill.remainingAmount <= 0) return { error: 'This table session has no remaining balance', status: 400 as const };

    const [session] = await db
      .select({ status: tableSessions.status })
      .from(tableSessions)
      .where(eq(tableSessions.id, input.tableSessionId))
      .limit(1);

    if (!session || !PAYABLE_TABLE_SESSION_STATUSES.includes(session.status as typeof PAYABLE_TABLE_SESSION_STATUSES[number])) {
      return { error: 'Table session is not payable', status: 400 as const };
    }

    if (input.guestSessionId) {
      const [guestSession] = await db
        .select({ id: guestSessions.id })
        .from(guestSessions)
        .where(and(eq(guestSessions.id, input.guestSessionId), eq(guestSessions.tableSessionId, input.tableSessionId)))
        .limit(1);
      if (!guestSession) return { error: 'Invalid guest session', status: 400 as const };
    }

    const settings = await this.getOrCreatePaymentSettings(bill.organizationId, bill.locationId);
    const tip = TipCalculationService.calculate({
      subtotalAmount: bill.remainingAmount,
      serviceChargeAmount: 0,
      tipPercentage: input.tipPercentage,
      customTipAmount: input.customTipAmount,
      roundUp: input.roundUp,
      tipsEnabled: settings.tipsEnabled,
      roundUpEnabled: settings.roundUpEnabled,
    });

    const totalAmount = bill.remainingAmount + tip.tipAmount;
    const idempotencyKey = input.idempotencyKey || crypto.randomUUID();

    const existingAttempt = await this.findByIdempotencyKey(idempotencyKey);
    if (existingAttempt?.stripePaymentIntentId) {
      const intent = await stripe.paymentIntents.retrieve(existingAttempt.stripePaymentIntentId);
      return this.toCreateSessionResponse(existingAttempt.id, intent);
    }

    const [attempt] = await db
      .insert(paymentAttempts)
      .values({
        organizationId: bill.organizationId,
        locationId: bill.locationId,
        tableSessionId: bill.tableSessionId,
        guestSessionId: input.guestSessionId ?? null,
        amountSubtotal: bill.remainingAmount,
        serviceChargeAmount: 0,
        tipAmount: tip.tipAmount,
        totalAmount,
        currency: bill.currency,
        status: 'created',
        idempotencyKey,
        metadata: { tipSource: tip.source },
      })
      .onConflictDoNothing({ target: paymentAttempts.idempotencyKey })
      .returning({ id: paymentAttempts.id });

    const resolvedAttempt = attempt ?? await this.findByIdempotencyKey(idempotencyKey);
    if (!resolvedAttempt) {
      return { error: 'Payment attempt could not be created', status: 500 as const };
    }

    const paymentIntent = await stripe.paymentIntents.create({
      amount: totalAmount,
      currency: bill.currency.toLowerCase(),
      automatic_payment_methods: { enabled: true },
      metadata: {
        paymentAttemptId: resolvedAttempt.id,
        tableSessionId: bill.tableSessionId,
        organizationId: bill.organizationId,
        locationId: bill.locationId,
        source: 'guest_table_payment',
      },
    }, {
      idempotencyKey: `guest-payment-${resolvedAttempt.id}`,
    });

    await db
      .update(paymentAttempts)
      .set({
        stripePaymentIntentId: paymentIntent.id,
        status: paymentIntent.status === 'requires_payment_method' ? 'requires_payment_method' : 'created',
        updatedAt: new Date(),
      })
      .where(eq(paymentAttempts.id, resolvedAttempt.id));

    await db
      .update(tableSessions)
      .set({ status: 'waiting_payment', updatedAt: new Date() })
      .where(and(eq(tableSessions.id, bill.tableSessionId), inArray(tableSessions.status, PAYABLE_TABLE_SESSION_STATUSES)));

    return this.toCreateSessionResponse(resolvedAttempt.id, paymentIntent);
  }

  static async getStatus(paymentAttemptId: string) {
    const [attempt] = await db
      .select({
        id: paymentAttempts.id,
        tableSessionId: paymentAttempts.tableSessionId,
        status: paymentAttempts.status,
        totalAmount: paymentAttempts.totalAmount,
        tipAmount: paymentAttempts.tipAmount,
        currency: paymentAttempts.currency,
        failureReason: paymentAttempts.failureReason,
        createdAt: paymentAttempts.createdAt,
        updatedAt: paymentAttempts.updatedAt,
      })
      .from(paymentAttempts)
      .where(eq(paymentAttempts.id, paymentAttemptId))
      .limit(1);

    return attempt ?? null;
  }

  static async markSucceededFromPaymentIntent(intent: Stripe.PaymentIntent) {
    const paymentAttemptId = intent.metadata?.paymentAttemptId;
    if (!paymentAttemptId) return false;

    const [attempt] = await db
      .update(paymentAttempts)
      .set({
        status: 'succeeded',
        paymentMethodType: getPaymentMethodType(intent),
        failureReason: null,
        updatedAt: new Date(),
      })
      .where(eq(paymentAttempts.id, paymentAttemptId))
      .returning({
        id: paymentAttempts.id,
        tableSessionId: paymentAttempts.tableSessionId,
        amountSubtotal: paymentAttempts.amountSubtotal,
        serviceChargeAmount: paymentAttempts.serviceChargeAmount,
      });

    if (!attempt) return false;

    const paidTowardBill = attempt.amountSubtotal + attempt.serviceChargeAmount;
    await db
      .update(tableSessions)
      .set({
        paidAmount: sql`${tableSessions.paidAmount} + ${paidTowardBill}`,
        remainingAmount: sql`greatest(${tableSessions.remainingAmount} - ${paidTowardBill}, 0)`,
        status: sql`case when greatest(${tableSessions.remainingAmount} - ${paidTowardBill}, 0) = 0 then 'paid'::table_session_status else 'partially_paid'::table_session_status end`,
        updatedAt: new Date(),
      })
      .where(eq(tableSessions.id, attempt.tableSessionId));

    return true;
  }

  static async markFailedFromPaymentIntent(intent: Stripe.PaymentIntent) {
    const paymentAttemptId = intent.metadata?.paymentAttemptId;
    if (!paymentAttemptId) return false;

    await db
      .update(paymentAttempts)
      .set({
        status: 'failed',
        failureReason: intent.last_payment_error?.message ?? 'Payment failed',
        paymentMethodType: getPaymentMethodType(intent),
        updatedAt: new Date(),
      })
      .where(eq(paymentAttempts.id, paymentAttemptId));

    return true;
  }

  private static async getOrCreatePaymentSettings(organizationId: string, locationId: string) {
    const [existing] = await db
      .select()
      .from(locationPaymentSettings)
      .where(eq(locationPaymentSettings.locationId, locationId))
      .limit(1);

    if (existing) return existing;

    const [created] = await db
      .insert(locationPaymentSettings)
      .values({ organizationId, locationId })
      .onConflictDoUpdate({
        target: locationPaymentSettings.locationId,
        set: { updatedAt: new Date() },
      })
      .returning();

    return created;
  }

  private static async calculateOrderSubtotal(tableSessionId: string) {
    const rows = await db
      .select({ total: orders.total })
      .from(orders)
      .where(eq(orders.tableSessionId, tableSessionId));

    return rows.reduce((sum, order) => sum + order.total, 0);
  }

  private static async calculatePaidAmount(tableSessionId: string) {
    const rows = await db
      .select({
        amountSubtotal: paymentAttempts.amountSubtotal,
        serviceChargeAmount: paymentAttempts.serviceChargeAmount,
      })
      .from(paymentAttempts)
      .where(and(eq(paymentAttempts.tableSessionId, tableSessionId), eq(paymentAttempts.status, 'succeeded')));

    return rows.reduce((sum, attempt) => sum + attempt.amountSubtotal + attempt.serviceChargeAmount, 0);
  }

  private static async findByIdempotencyKey(idempotencyKey: string) {
    const [attempt] = await db
      .select({
        id: paymentAttempts.id,
        stripePaymentIntentId: paymentAttempts.stripePaymentIntentId,
      })
      .from(paymentAttempts)
      .where(eq(paymentAttempts.idempotencyKey, idempotencyKey))
      .orderBy(desc(paymentAttempts.createdAt))
      .limit(1);

    return attempt ?? null;
  }

  private static toCreateSessionResponse(paymentAttemptId: string, paymentIntent: Stripe.PaymentIntent) {
    return {
      paymentAttemptId,
      paymentIntentId: paymentIntent.id,
      clientSecret: paymentIntent.client_secret,
      status: paymentIntent.status,
    };
  }
}

function getPaymentMethodType(intent: Stripe.PaymentIntent) {
  const paymentMethodTypes = intent.payment_method_types;
  return paymentMethodTypes?.[0] ?? null;
}
