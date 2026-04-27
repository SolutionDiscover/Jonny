# Choise SaaS MVP

UK restaurant SaaS for independent venues.

## What Is Built

- Clerk sign-up/sign-in pages
- Onboarding that creates the first organization, owner, location, menu item, and table
- Dashboard pages at `/dashboard`, `/dashboard/menu`, `/dashboard/tables`, `/dashboard/orders`, `/dashboard/analytics`, and `/dashboard/billing`
- Public QR ordering at `/ordering/{locationId}/{tableId}`
- Stripe subscription billing through Checkout Sessions, Customer Portal, and webhooks
- PostgreSQL schema managed by Drizzle

## Required Environment Variables

```env
DATABASE_URL="postgresql://username:password@localhost:5432/choise_db"
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=pk_test_...
STRIPE_STARTER_PRICE_ID=price_...
STRIPE_PRO_PRICE_ID=price_...
STRIPE_ONBOARDING_PRICE_ID=price_...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Database Setup

1. Create a local PostgreSQL database named `choise_db`.
2. Copy `.env.example` to `.env.local` and set `DATABASE_URL`.
3. Generate migrations after schema changes:
   ```bash
   npm run db:generate
   ```
4. Apply migrations:
   ```bash
   npm run db:migrate
   ```

Do not use `npm run db:seed` for the authenticated end-to-end flow. The seed data is only sample restaurant data and is not connected to a Clerk user or active subscription.

## Clerk Setup

1. Create a Clerk app.
2. Configure local paths:
   - Sign-in URL: `/sign-in`
   - Sign-up URL: `/sign-up`
   - After sign-in URL: `/dashboard`
   - After sign-up URL: `/onboarding`
3. Enable a local sign-up method, usually email code or email/password.
4. Copy Clerk keys into `.env.local`.

## Stripe Setup

1. In Stripe test mode, create recurring monthly Prices:
   - `Choise Starter`, GBP 29.00 monthly
   - `Choise Pro`, GBP 79.00 monthly
2. Optionally create a one-time Price:
   - `Choise Onboarding Fee`, GBP 50.00
3. Set `STRIPE_STARTER_PRICE_ID`, `STRIPE_PRO_PRICE_ID`, and `STRIPE_ONBOARDING_PRICE_ID`.
4. Enable the Stripe Customer Portal in test mode.
5. Forward local webhooks:
   ```bash
   stripe listen --forward-to localhost:3000/api/webhooks/stripe
   ```
6. Set the printed `whsec_...` value as `STRIPE_WEBHOOK_SECRET`.
7. Send these events:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
   - `invoice.payment_succeeded`
   - `invoice.payment_failed`

## Local Run Checklist

1. Install dependencies:
   ```bash
   npm install
   ```
2. Fill `.env.local`.
3. Ensure PostgreSQL is running.
4. Run migrations:
   ```bash
   npm run db:migrate
   ```
5. Start Stripe webhook forwarding.
6. Run checks:
   ```bash
   npm run lint
   npm run build
   ```
7. Start the app:
   ```bash
   npm run dev
   ```
8. Open `http://localhost:3000/sign-up`.

## End-To-End Test Checklist

1. Sign up at `/sign-up`.
2. Confirm redirect to `/onboarding`.
3. Submit onboarding.
4. Confirm redirect to `/dashboard/billing` while no subscription is active.
5. Complete Stripe Checkout for Starter or Pro.
6. Confirm webhook creates an active or trialing subscription.
7. Visit `/dashboard`.
8. Generate or inspect a table QR code at `/dashboard/tables`.
9. Open `/ordering/{locationId}/{tableId}` in a fresh browser session.
10. Place an order.
11. Confirm it appears in `/dashboard/orders`.
12. Change order status.
13. Confirm analytics records one order event.
