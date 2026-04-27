import Stripe from 'stripe';
import { PLANS, type PlanType } from './plans';

// In production a missing key is fatal. In dev it only warns so the rest
// of the app still renders while Stripe is not yet configured.
if (!process.env.STRIPE_SECRET_KEY && process.env.NODE_ENV === 'production') {
  throw new Error('STRIPE_SECRET_KEY is required in production');
}
if (!process.env.STRIPE_SECRET_KEY) {
  console.warn('[dev] STRIPE_SECRET_KEY not set — billing API calls will fail');
}

export const stripe = process.env.STRIPE_SECRET_KEY
  ? new Stripe(process.env.STRIPE_SECRET_KEY, {
      apiVersion: '2026-03-25.dahlia',
    })
  : (null as unknown as Stripe);

export const ONBOARDING_PRICE_ID = process.env.STRIPE_ONBOARDING_PRICE_ID;

export { PLANS, type PlanType };
