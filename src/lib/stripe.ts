import Stripe from 'stripe';
import { PLANS, type PlanType } from './plans';

// Lazily initialised so that the module can be imported at build time without
// STRIPE_SECRET_KEY being present. Validation is deferred to the first actual
// use of the client (i.e. at request time, not during `next build`).
let _stripe: Stripe | null = null;

function getStripeClient(): Stripe {
  if (_stripe) return _stripe;

  if (!process.env.STRIPE_SECRET_KEY) {
    if (process.env.NODE_ENV === 'production') {
      throw new Error('STRIPE_SECRET_KEY is required in production');
    }
    console.warn('[dev] STRIPE_SECRET_KEY not set — billing API calls will fail');
  }

  _stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2026-03-25.dahlia',
  });

  return _stripe;
}

// Export a Proxy so callers can use `stripe.xyz` without any import changes.
// Property access is forwarded to the real client, which is initialised on
// first use (at runtime, not at module evaluation / build time).
export const stripe = new Proxy({} as Stripe, {
  get(_target, prop) {
    return Reflect.get(getStripeClient(), prop);
  },
});

export const ONBOARDING_PRICE_ID = process.env.STRIPE_ONBOARDING_PRICE_ID;

export { PLANS, type PlanType };
