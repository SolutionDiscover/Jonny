// drizzle/schema.ts
import { pgTable, text, integer, timestamp, boolean, jsonb, uuid, pgEnum, index, uniqueIndex } from 'drizzle-orm/pg-core';
import { relations, sql } from 'drizzle-orm';
import type { ThemeSettings } from '../lib/theme';

export const roleEnum = pgEnum('role', ['OWNER', 'MANAGER', 'STAFF', 'VIEWER']);
export const orderStatusEnum = pgEnum('order_status', ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED']);
export const paymentAttemptStatusEnum = pgEnum('payment_attempt_status', [
  'created',
  'requires_payment_method',
  'processing',
  'succeeded',
  'failed',
  'cancelled',
  'expired',
]);
export const tableSessionStatusEnum = pgEnum('table_session_status', [
  'free',
  'ordering',
  'waiting_payment',
  'partially_paid',
  'paid',
  'needs_staff',
  'closed',
]);

export const users = pgTable('users', {
  id: text('id').primaryKey(),
  email: text('email').unique().notNull(),
  role: roleEnum('role').notNull(),
  organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const organizations = pgTable('organizations', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: text('name').notNull(),
  stripeId: text('stripe_id').unique(),
  currency: text('currency').default('GBP').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const memberships = pgTable('memberships', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: text('user_id').references(() => users.id).notNull(),
  organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
  role: roleEnum('role').notNull(),
});

export const locations = pgTable('locations', {
  id: uuid('id').primaryKey().defaultRandom(),
  organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
  name: text('name').notNull(),
  address: text('address').notNull(),
  cuisine: text('cuisine'),
  qrCodeUrl: text('qr_code_url'),
});

export const restaurantThemeSettings = pgTable('restaurant_theme_settings', {
  id: uuid('id').primaryKey().defaultRandom(),
  organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
  locationId: uuid('location_id').references(() => locations.id).notNull(),
  draftSettings: jsonb('draft_settings').$type<ThemeSettings>().notNull(),
  publishedSettings: jsonb('published_settings').$type<ThemeSettings>(),
  publishedAt: timestamp('published_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

export const tables = pgTable('tables', {
  id: uuid('id').primaryKey().defaultRandom(),
  locationId: uuid('location_id').references(() => locations.id).notNull(),
  number: integer('number').notNull(),
  qrCodeUrl: text('qr_code_url'),
});

export const tableSessions = pgTable('table_sessions', {
  id: uuid('id').primaryKey().defaultRandom(),
  organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
  locationId: uuid('location_id').references(() => locations.id).notNull(),
  tableId: uuid('table_id').references(() => tables.id),
  status: tableSessionStatusEnum('status').default('ordering').notNull(),
  subtotalAmount: integer('subtotal_amount').default(0).notNull(),
  serviceChargeAmount: integer('service_charge_amount').default(0).notNull(),
  tipAmount: integer('tip_amount').default(0).notNull(),
  totalAmount: integer('total_amount').default(0).notNull(),
  paidAmount: integer('paid_amount').default(0).notNull(),
  remainingAmount: integer('remaining_amount').default(0).notNull(),
  openedAt: timestamp('opened_at').defaultNow().notNull(),
  closedAt: timestamp('closed_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  locationTableStatusIdx: index('table_sessions_location_table_status_idx').on(table.locationId, table.tableId, table.status),
  locationOpenedAtIdx: index('table_sessions_location_opened_at_idx').on(table.locationId, table.openedAt),
  organizationStatusIdx: index('table_sessions_organization_status_idx').on(table.organizationId, table.status),
  activeTableUniqueIdx: uniqueIndex('table_sessions_one_active_table_idx')
    .on(table.locationId, table.tableId)
    .where(sql`${table.tableId} is not null and ${table.status} in ('ordering', 'waiting_payment', 'partially_paid', 'needs_staff')`),
}));

export const guestSessions = pgTable('guest_sessions', {
  id: uuid('id').primaryKey().defaultRandom(),
  tableSessionId: uuid('table_session_id').references(() => tableSessions.id).notNull(),
  label: text('label'),
  deviceFingerprintHash: text('device_fingerprint_hash'),
  joinedAt: timestamp('joined_at').defaultNow().notNull(),
  lastSeenAt: timestamp('last_seen_at').defaultNow().notNull(),
}, (table) => ({
  tableSessionIdx: index('guest_sessions_table_session_idx').on(table.tableSessionId),
}));

export const tableStatusEvents = pgTable('table_status_events', {
  id: uuid('id').primaryKey().defaultRandom(),
  tableSessionId: uuid('table_session_id').references(() => tableSessions.id).notNull(),
  tableId: uuid('table_id').references(() => tables.id),
  fromStatus: tableSessionStatusEnum('from_status'),
  toStatus: tableSessionStatusEnum('to_status').notNull(),
  reason: text('reason'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  tableSessionCreatedAtIdx: index('table_status_events_table_session_created_at_idx').on(table.tableSessionId, table.createdAt),
  tableCreatedAtIdx: index('table_status_events_table_created_at_idx').on(table.tableId, table.createdAt),
}));

export const menus = pgTable('menus', {
  id: uuid('id').primaryKey().defaultRandom(),
  locationId: uuid('location_id').references(() => locations.id).notNull(),
  name: text('name').notNull(),
  isActive: boolean('is_active').default(true).notNull(),
});

export const menuSections = pgTable('menu_sections', {
  id: uuid('id').primaryKey().defaultRandom(),
  menuId: uuid('menu_id').references(() => menus.id).notNull(),
  name: text('name').notNull(),
  order: integer('order').notNull(),
});

export const menuItems = pgTable('menu_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  sectionId: uuid('section_id').references(() => menuSections.id).notNull(),
  name: text('name').notNull(),
  description: text('description'),
  price: integer('price').notNull(), // in pence
  imageUrl: text('image_url'),
  isAvailable: boolean('is_available').default(true).notNull(),
});

export const menuItemModifiers = pgTable('menu_item_modifiers', {
  id: uuid('id').primaryKey().defaultRandom(),
  itemId: uuid('item_id').references(() => menuItems.id).notNull(),
  name: text('name').notNull(),
  price: integer('price').notNull(),
  required: boolean('required').default(false).notNull(),
});

export const orders = pgTable('orders', {
  id: uuid('id').primaryKey().defaultRandom(),
  locationId: uuid('location_id').references(() => locations.id).notNull(),
  tableId: uuid('table_id').references(() => tables.id),
  tableSessionId: uuid('table_session_id').references(() => tableSessions.id),
  customerId: uuid('customer_id').references(() => customers.id),
  status: orderStatusEnum('status').default('PENDING').notNull(),
  total: integer('total').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  tableSessionIdx: index('orders_table_session_idx').on(table.tableSessionId),
  locationTableCreatedAtIdx: index('orders_location_table_created_at_idx').on(table.locationId, table.tableId, table.createdAt),
}));

export const orderItems = pgTable('order_items', {
  id: uuid('id').primaryKey().defaultRandom(),
  orderId: uuid('order_id').references(() => orders.id).notNull(),
  itemId: uuid('item_id').references(() => menuItems.id).notNull(),
  quantity: integer('quantity').notNull(),
  modifiers: jsonb('modifiers'),
});

export const customers = pgTable('customers', {
  id: uuid('id').primaryKey().defaultRandom(),
  organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
  email: text('email'),
  phone: text('phone'),
  loyaltyPoints: integer('loyalty_points').default(0).notNull(),
});

export const payments = pgTable('payments', {
  id: uuid('id').primaryKey().defaultRandom(),
  orderId: uuid('order_id').references(() => orders.id).notNull(),
  tableSessionId: uuid('table_session_id').references(() => tableSessions.id),
  amount: integer('amount').notNull(),
  status: text('status').notNull(),
  stripeId: text('stripe_id'),
}, (table) => ({
  tableSessionIdx: index('payments_table_session_idx').on(table.tableSessionId),
}));

export const locationPaymentSettings = pgTable('location_payment_settings', {
  id: uuid('id').primaryKey().defaultRandom(),
  organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
  locationId: uuid('location_id').references(() => locations.id).notNull(),
  applePayEnabled: boolean('apple_pay_enabled').default(true).notNull(),
  googlePayEnabled: boolean('google_pay_enabled').default(true).notNull(),
  cardEnabled: boolean('card_enabled').default(true).notNull(),
  payAtCounterEnabled: boolean('pay_at_counter_enabled').default(false).notNull(),
  serviceChargeEnabled: boolean('service_charge_enabled').default(false).notNull(),
  serviceChargePercentageBps: integer('service_charge_percentage_bps').default(0).notNull(),
  serviceChargeLabel: text('service_charge_label').default('Service charge').notNull(),
  tipsEnabled: boolean('tips_enabled').default(true).notNull(),
  defaultTipOptions: jsonb('default_tip_options').$type<number[]>().default([0, 5, 10, 12.5, 15]).notNull(),
  roundUpEnabled: boolean('round_up_enabled').default(true).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  locationUniqueIdx: uniqueIndex('location_payment_settings_location_idx').on(table.locationId),
  organizationLocationIdx: index('location_payment_settings_organization_location_idx').on(table.organizationId, table.locationId),
}));

export const paymentAttempts = pgTable('payment_attempts', {
  id: uuid('id').primaryKey().defaultRandom(),
  organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
  locationId: uuid('location_id').references(() => locations.id).notNull(),
  tableSessionId: uuid('table_session_id').references(() => tableSessions.id).notNull(),
  guestSessionId: uuid('guest_session_id').references(() => guestSessions.id),
  stripePaymentIntentId: text('stripe_payment_intent_id').unique(),
  amountSubtotal: integer('amount_subtotal').notNull(),
  serviceChargeAmount: integer('service_charge_amount').default(0).notNull(),
  tipAmount: integer('tip_amount').default(0).notNull(),
  totalAmount: integer('total_amount').notNull(),
  currency: text('currency').default('GBP').notNull(),
  status: paymentAttemptStatusEnum('status').default('created').notNull(),
  paymentMethodType: text('payment_method_type'),
  failureReason: text('failure_reason'),
  idempotencyKey: text('idempotency_key').unique().notNull(),
  metadata: jsonb('metadata'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  tableSessionStatusIdx: index('payment_attempts_table_session_status_idx').on(table.tableSessionId, table.status),
  organizationLocationCreatedAtIdx: index('payment_attempts_organization_location_created_at_idx').on(table.organizationId, table.locationId, table.createdAt),
  stripePaymentIntentIdx: index('payment_attempts_stripe_payment_intent_idx').on(table.stripePaymentIntentId),
}));

export const subscriptions = pgTable('subscriptions', {
  id: uuid('id').primaryKey().defaultRandom(),
  organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
  stripeId: text('stripe_id').unique().notNull(),
  plan: text('plan').notNull(),
  status: text('status').notNull(),
  currentPeriodStart: timestamp('current_period_start'),
  currentPeriodEnd: timestamp('current_period_end'),
  cancelAtPeriodEnd: boolean('cancel_at_period_end').default(false).notNull(),
  trialEndsAt: timestamp('trial_ends_at'),
});

export const events = pgTable('events', {
  id: uuid('id').primaryKey().defaultRandom(),
  organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
  type: text('type').notNull(),
  data: jsonb('data'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const auditLogs = pgTable('audit_logs', {
  id: uuid('id').primaryKey().defaultRandom(),
  organizationId: uuid('organization_id').references(() => organizations.id).notNull(),
  userId: text('user_id').references(() => users.id),
  action: text('action').notNull(),
  data: jsonb('data'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  organization: one(organizations, { fields: [users.organizationId], references: [organizations.id] }),
  memberships: many(memberships),
}));

export const organizationsRelations = relations(organizations, ({ many }) => ({
  users: many(users),
  locations: many(locations),
  customers: many(customers),
  events: many(events),
  subscriptions: many(subscriptions),
  memberships: many(memberships),
  themeSettings: many(restaurantThemeSettings),
  tableSessions: many(tableSessions),
}));

// Add other relations as needed...
