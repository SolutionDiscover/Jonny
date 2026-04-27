export const PLANS = {
  starter: {
    name: 'Starter',
    price: 2900,
    stripeId: process.env.STRIPE_STARTER_PRICE_ID,
    features: ['1 location', 'Basic menu management', 'QR ordering', 'Order management'],
  },
  pro: {
    name: 'Pro',
    price: 7900,
    stripeId: process.env.STRIPE_PRO_PRICE_ID,
    features: ['5 locations', 'Advanced analytics', 'Staff management', 'Customer loyalty', 'Priority support'],
  },
} as const;

export type PlanType = keyof typeof PLANS;
