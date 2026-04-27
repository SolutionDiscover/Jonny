// lib/auth.ts
import { auth } from '@clerk/nextjs/server';
import { db } from './db';
import { users, organizations, subscriptions, locations } from '../drizzle/schema';
import { eq, and, desc } from 'drizzle-orm';
import type { InferSelectModel } from 'drizzle-orm';
import {
  DEV_AUTH_BYPASS,
  mockDevLocation,
  mockDevOrganization,
  mockDevUser,
} from './dev-auth';

const activeSubscriptionStates = ['active', 'trialing'];
type Subscription = InferSelectModel<typeof subscriptions>;

export async function getCurrentUser() {
  if (DEV_AUTH_BYPASS) {
    return {
      id: mockDevUser.id,
      email: mockDevUser.email,
      role: mockDevUser.role,
      organizationId: mockDevUser.organizationId,
      createdAt: new Date('2026-01-01T00:00:00.000Z'),
    };
  }

  const { userId } = await auth();
  if (!userId) return null;

  const user = await db
    .select()
    .from(users)
    .where(eq(users.id, userId))
    .limit(1);

  return user[0] || null;
}

export async function getCurrentOrganization() {
  if (DEV_AUTH_BYPASS) {
    return mockDevOrganization;
  }

  const user = await getCurrentUser();
  if (!user) return null;

  const org = await db
    .select()
    .from(organizations)
    .where(eq(organizations.id, user.organizationId))
    .limit(1);

  return org[0] || null;
}

export async function requireAuth() {
  const user = await getCurrentUser();
  if (!user) throw new Error('Unauthorized');
  return user;
}

export async function requireOrganization() {
  const org = await getCurrentOrganization();
  if (!org) throw new Error('No organization found');
  return org;
}

export async function requireManagerOrOwner() {
  const user = await requireAuth();
  if (user.role !== 'OWNER' && user.role !== 'MANAGER') {
    throw new Error('Insufficient permissions');
  }
  return user;
}

export async function getSubscriptionForOrg(organizationId: string) {
  if (DEV_AUTH_BYPASS) {
    return {
      id: '00000000-0000-4000-8000-000000000301',
      organizationId,
      stripeId: 'sub_dev_bypass',
      plan: 'pro',
      status: 'trialing',
      currentPeriodStart: new Date('2026-04-01T00:00:00.000Z'),
      currentPeriodEnd: new Date('2026-04-15T00:00:00.000Z'),
      cancelAtPeriodEnd: false,
      trialEndsAt: new Date('2026-04-15T00:00:00.000Z'),
    } satisfies Subscription;
  }

  const result = await db
    .select()
    .from(subscriptions)
    .where(eq(subscriptions.organizationId, organizationId))
    .orderBy(desc(subscriptions.currentPeriodStart))
    .limit(1);

  return result[0] || null;
}

export function isSubscriptionActive(subscription: Subscription | null | undefined) {
  return subscription && activeSubscriptionStates.includes(subscription.status);
}

export function isSubscriptionRestricted(subscription: Subscription | null | undefined) {
  return !isSubscriptionActive(subscription);
}

export async function requireActiveSubscription() {
  const org = await requireOrganization();
  const subscription = await getSubscriptionForOrg(org.id);
  if (!isSubscriptionActive(subscription)) {
    throw new Error('Subscription required');
  }
  return subscription;
}

export async function getOrganizationForLocation(locationId: string) {
  if (DEV_AUTH_BYPASS && locationId === mockDevLocation.id) {
    return {
      locationId: mockDevLocation.id,
      organizationId: mockDevOrganization.id,
    };
  }

  const result = await db
    .select({ locationId: locations.id, organizationId: locations.organizationId })
    .from(locations)
    .where(eq(locations.id, locationId))
    .limit(1);

  return result[0] || null;
}

export async function requireLocationForOrganization(locationId: string, organizationId: string) {
  if (
    DEV_AUTH_BYPASS &&
    locationId === mockDevLocation.id &&
    organizationId === mockDevOrganization.id
  ) {
    return mockDevLocation;
  }

  const result = await db
    .select()
    .from(locations)
    .where(and(eq(locations.id, locationId), eq(locations.organizationId, organizationId)))
    .limit(1);

  return result[0] || null;
}
