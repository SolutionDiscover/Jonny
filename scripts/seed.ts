// scripts/seed.ts
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import QRCode from 'qrcode';
import { and, eq } from 'drizzle-orm';
import {
  events,
  locations,
  menuItems,
  menuSections,
  menus,
  orderItems,
  orders,
  organizations,
  tables,
  users,
} from '../src/drizzle/schema';

function loadEnvFile() {
  const envPath = resolve(process.cwd(), '.env');
  if (!existsSync(envPath)) return;

  const content = readFileSync(envPath, 'utf8');
  for (const line of content.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;

    const separatorIndex = trimmed.indexOf('=');
    if (separatorIndex === -1) continue;

    const key = trimmed.slice(0, separatorIndex).trim();
    const rawValue = trimmed.slice(separatorIndex + 1).trim();
    const value = rawValue.replace(/^["']|["']$/g, '');
    if (!(key in process.env)) {
      process.env[key] = value;
    }
  }
}

loadEnvFile();

let db: typeof import('../src/lib/db').db;
let client: typeof import('../src/lib/db').client;

const DEMO_ORG_NAME = 'Midnight Bakery';
const DEMO_LOCATION_NAME = 'Midnight Bakery Prague';
const DEMO_MENU_NAME = 'Breakfast, coffee and bakery';
const DEMO_APP_URL = process.env.DEMO_APP_URL ?? 'http://localhost:3000';

const CUSTOMER_NAMES = [
  'Martin Novak',
  'Anna Svobodova',
  'Peter Kral',
  'Eva Dvorakova',
  'Jakub Vesely',
];

const MENU = [
  {
    name: 'Breakfast',
    items: [
      ['Avocado toast', 'Sourdough, avocado, poached egg, chilli flakes.', 950],
      ['Breakfast bowl', 'Greek yoghurt, granola, berries, honey.', 890],
      ['Eggs on sourdough', 'Soft scrambled eggs, chives, buttered toast.', 820],
      ['Ham and cheese croissant', 'Buttery croissant with smoked ham and Emmental.', 760],
      ['Overnight oats', 'Apple, cinnamon, almonds, maple.', 690],
    ],
  },
  {
    name: 'Coffee',
    items: [
      ['Cappuccino', 'Double espresso, steamed milk, cocoa finish.', 390],
      ['Flat white', 'Double ristretto with silky microfoam.', 420],
      ['Espresso', 'House blend, chocolate and hazelnut notes.', 290],
      ['Iced latte', 'Espresso, cold milk, ice.', 450],
      ['Batch brew', 'Rotating filter coffee.', 360],
    ],
  },
  {
    name: 'Desserts',
    items: [
      ['Croissant', 'Classic butter croissant baked every morning.', 390],
      ['Cheesecake slice', 'Vanilla cheesecake with berry compote.', 690],
      ['Cinnamon roll', 'Cardamom dough, cinnamon sugar, cream glaze.', 520],
      ['Pistachio cruffin', 'Laminated pastry with pistachio cream.', 640],
      ['Chocolate tart', 'Dark chocolate ganache, cocoa shortcrust.', 620],
    ],
  },
  {
    name: 'Drinks',
    items: [
      ['Matcha latte', 'Ceremonial matcha with steamed milk.', 520],
      ['Fresh orange juice', 'Pressed to order.', 490],
      ['Sparkling lemonade', 'Lemon, mint, soda.', 430],
      ['Chai latte', 'House chai, steamed milk, cinnamon.', 490],
      ['Still water', 'Local mineral water.', 250],
    ],
  },
] as const;

const DEMO_ORDERS = [
  {
    number: 'MB-1046',
    status: 'PENDING' as const,
    tableNumber: 3,
    minutesAgo: 4,
    type: 'table',
    channel: 'Direct table ordering',
    customer: 'Anna Svobodova',
    items: [['Cappuccino', 2], ['Croissant', 2], ['Avocado toast', 1]] as const,
  },
  {
    number: 'MB-1045',
    status: 'CONFIRMED' as const,
    tableNumber: null,
    minutesAgo: 9,
    type: 'delivery',
    channel: 'Wolt',
    customer: 'Martin Novak',
    items: [['Breakfast bowl', 1], ['Flat white', 1], ['Cheesecake slice', 1]] as const,
  },
  {
    number: 'MB-1044',
    status: 'PREPARING' as const,
    tableNumber: null,
    minutesAgo: 16,
    type: 'delivery',
    channel: 'Bolt Food',
    customer: 'Peter Kral',
    items: [['Avocado toast', 2], ['Matcha latte', 2]] as const,
  },
  {
    number: 'MB-1043',
    status: 'READY' as const,
    tableNumber: null,
    minutesAgo: 24,
    type: 'pickup',
    channel: 'Pickup orders',
    customer: 'Eva Dvorakova',
    items: [['Flat white', 1], ['Cinnamon roll', 1], ['Croissant', 1]] as const,
  },
  {
    number: 'MB-1042',
    status: 'CONFIRMED' as const,
    tableNumber: 8,
    minutesAgo: 31,
    type: 'table',
    channel: 'Direct table ordering',
    customer: 'Jakub Vesely',
    items: [['Breakfast bowl', 2], ['Cappuccino', 2]] as const,
  },
  {
    number: 'MB-1041',
    status: 'COMPLETED' as const,
    tableNumber: 1,
    minutesAgo: 48,
    type: 'table',
    channel: 'Direct table ordering',
    customer: 'Martin Novak',
    items: [['Avocado toast', 1], ['Flat white', 1], ['Cheesecake slice', 1]] as const,
  },
  {
    number: 'MB-1040',
    status: 'COMPLETED' as const,
    tableNumber: null,
    minutesAgo: 68,
    type: 'delivery',
    channel: 'Uber Eats',
    customer: 'Anna Svobodova',
    items: [['Croissant', 4], ['Cappuccino', 2], ['Fresh orange juice', 2]] as const,
  },
  {
    number: 'MB-1039',
    status: 'COMPLETED' as const,
    tableNumber: 6,
    minutesAgo: 84,
    type: 'table',
    channel: 'Direct table ordering',
    customer: 'Peter Kral',
    items: [['Ham and cheese croissant', 1], ['Chai latte', 1]] as const,
  },
  {
    number: 'MB-1038',
    status: 'COMPLETED' as const,
    tableNumber: 10,
    minutesAgo: 102,
    type: 'table',
    channel: 'Direct table ordering',
    customer: 'Eva Dvorakova',
    items: [['Matcha latte', 1], ['Pistachio cruffin', 1]] as const,
  },
  {
    number: 'MB-1037',
    status: 'COMPLETED' as const,
    tableNumber: null,
    minutesAgo: 138,
    type: 'takeaway',
    channel: 'Pickup orders',
    customer: 'Jakub Vesely',
    items: [['Batch brew', 1], ['Overnight oats', 1]] as const,
  },
];

const NOTIFICATIONS = [
  ['New Wolt order', 'MB-1045 from Martin Novak', 'Wolt'],
  ['New Bolt order', 'MB-1044 from Peter Kral', 'Bolt Food'],
  ['New table order', 'Table 3 added breakfast and coffee', 'Direct table ordering'],
  ['Order confirmed', 'MB-1045 confirmed by kitchen', 'Kitchen'],
  ['Order completed', 'MB-1041 closed at Table 1', 'Service'],
] as const;

const MENU_PRICE_BY_NAME = new Map<string, number>(
  MENU.flatMap((section) =>
    section.items.map(([name, , price]) => [name, price] as [string, number])
  )
);

async function getOrCreateOrganization() {
  const [existing] = await db
    .select()
    .from(organizations)
    .where(eq(organizations.name, DEMO_ORG_NAME))
    .limit(1);

  if (existing) return existing;

  const [org] = await db.insert(organizations).values({
    name: DEMO_ORG_NAME,
    currency: 'EUR',
  }).returning();

  return org;
}

async function attachDemoUser(organizationId: string) {
  const demoUserId = process.env.DEMO_USER_ID;
  if (!demoUserId) return;

  await db.insert(users).values({
    id: demoUserId,
    email: process.env.DEMO_USER_EMAIL ?? 'demo@midnightbakery.cz',
    role: 'OWNER',
    organizationId,
  }).onConflictDoUpdate({
    target: users.id,
    set: {
      email: process.env.DEMO_USER_EMAIL ?? 'demo@midnightbakery.cz',
      role: 'OWNER',
      organizationId,
    },
  });
}

async function getOrCreateLocation(organizationId: string) {
  const [existing] = await db
    .select()
    .from(locations)
    .where(and(eq(locations.organizationId, organizationId), eq(locations.name, DEMO_LOCATION_NAME)))
    .limit(1);

  if (existing) return existing;

  const [location] = await db.insert(locations).values({
    organizationId,
    name: DEMO_LOCATION_NAME,
    address: 'Krizikova 42, Prague 8, Czech Republic',
    cuisine: 'Bakery, coffee and breakfast',
  }).returning();

  return location;
}

async function getOrCreateMenu(locationId: string) {
  const [existing] = await db
    .select()
    .from(menus)
    .where(and(eq(menus.locationId, locationId), eq(menus.name, DEMO_MENU_NAME)))
    .limit(1);

  if (existing) return existing;

  const [menu] = await db.insert(menus).values({
    locationId,
    name: DEMO_MENU_NAME,
    isActive: true,
  }).returning();

  const sections = await db.insert(menuSections).values(
    MENU.map((section, index) => ({
      menuId: menu.id,
      name: section.name,
      order: index + 1,
    }))
  ).returning();

  const sectionByName = new Map(sections.map((section) => [section.name, section.id]));

  await db.insert(menuItems).values(
    MENU.flatMap((section) =>
      section.items.map(([name, description, price]) => ({
        sectionId: sectionByName.get(section.name)!,
        name,
        description,
        price,
        isAvailable: true,
      }))
    )
  );

  return menu;
}

async function ensureTables(locationId: string) {
  const existingTables = await db
    .select()
    .from(tables)
    .where(eq(tables.locationId, locationId));

  if (existingTables.length >= 12) return existingTables;

  const existingNumbers = new Set(existingTables.map((table) => table.number));
  const missingTables = Array.from({ length: 12 })
    .map((_, index) => index + 1)
    .filter((number) => !existingNumbers.has(number));

  const createdTables = missingTables.length
    ? await db.insert(tables).values(
        missingTables.map((number) => ({
          locationId,
          number,
        }))
      ).returning()
    : [];

  const allTables = [...existingTables, ...createdTables].sort((a, b) => a.number - b.number);

  for (const table of allTables) {
    if (table.qrCodeUrl) continue;
    const url = `${DEMO_APP_URL}/ordering/${locationId}/${table.id}`;
    const qrCodeUrl = await QRCode.toDataURL(url, { margin: 2, width: 200 });
    await db.update(tables).set({ qrCodeUrl }).where(eq(tables.id, table.id));
    table.qrCodeUrl = qrCodeUrl;
  }

  return allTables;
}

async function getMenuItemMap(locationId: string) {
  const items = await db
    .select({
      id: menuItems.id,
      name: menuItems.name,
      price: menuItems.price,
    })
    .from(menuItems)
    .innerJoin(menuSections, eq(menuItems.sectionId, menuSections.id))
    .innerJoin(menus, eq(menuSections.menuId, menus.id))
    .where(eq(menus.locationId, locationId));

  return new Map(items.map((item) => [item.name, item]));
}

async function ensureDemoOrders(
  locationId: string,
  organizationId: string,
  demoTables: { id: string; number: number }[]
) {
  const existingOrders = await db
    .select()
    .from(orders)
    .where(eq(orders.locationId, locationId))
    .limit(1);

  if (existingOrders.length > 0) return;

  const itemByName = await getMenuItemMap(locationId);
  const tableByNumber = new Map(demoTables.map((table) => [table.number, table]));

  for (const demoOrder of DEMO_ORDERS) {
    const rows: { item: { id: string; name: string; price: number }; quantity: number }[] = [];
    for (const [name, quantity] of demoOrder.items) {
      const item = itemByName.get(name);
      if (item) rows.push({ item, quantity });
    }

    const total = rows.reduce((sum, row) => sum + row.item.price * row.quantity, 0);
    const createdAt = new Date(Date.now() - demoOrder.minutesAgo * 60 * 1000);
    const table = demoOrder.tableNumber ? tableByNumber.get(demoOrder.tableNumber) : undefined;
    const [order] = await db.insert(orders).values({
      locationId,
      tableId: table?.id,
      status: demoOrder.status,
      total,
      createdAt,
    }).returning();

    await db.insert(orderItems).values(rows.map((row) => ({
      orderId: order.id,
      itemId: row.item.id,
      quantity: row.quantity,
    })));

    await db.insert(events).values({
      organizationId,
      type: 'order_submitted',
      data: {
        orderId: order.id,
        orderNumber: demoOrder.number,
        total,
        itemCount: rows.reduce((sum, row) => sum + row.quantity, 0),
        orderType: demoOrder.type,
        channel: demoOrder.channel,
        customer: demoOrder.customer,
        tableNumber: demoOrder.tableNumber,
        items: demoOrder.items.map(([name, quantity]) => ({ name, quantity })),
      },
      createdAt,
    });

    if (demoOrder.status !== 'PENDING') {
      await db.insert(events).values({
        organizationId,
        type: 'order_status_changed',
        data: {
          orderId: order.id,
          orderNumber: demoOrder.number,
          newStatus: demoOrder.status,
          channel: demoOrder.channel,
        },
        createdAt: new Date(createdAt.getTime() + 3 * 60 * 1000),
      });
    }
  }
}

async function ensureAnalyticsAndNotifications(organizationId: string) {
  const existingSnapshot = await db
    .select()
    .from(events)
    .where(and(eq(events.organizationId, organizationId), eq(events.type, 'demo_analytics_snapshot')))
    .limit(1);

  if (existingSnapshot.length > 0) return;

  const today = new Date();
  const remainingTodayOrders = 36;
  const remainingTodayRevenue = 38200 - DEMO_ORDERS.reduce((sum, order) => {
    return sum + order.items.reduce((itemSum, [name, quantity]) => {
      const price = MENU_PRICE_BY_NAME.get(name) ?? 0;
      return itemSum + price * quantity;
    }, 0);
  }, 0);

  const todayChannels = [
    ['Uber Eats', 8],
    ['Wolt', 10],
    ['Bolt Food', 10],
    ['Direct orders', 18],
  ] as const;

  let generatedToday = 0;
  const analyticsEvents: (typeof events.$inferInsert)[] = [];
  for (const [channel, count] of todayChannels) {
    for (let index = 0; index < count; index += 1) {
      if (generatedToday >= remainingTodayOrders) break;
      generatedToday += 1;
      analyticsEvents.push({
        organizationId,
        type: 'order_submitted',
        data: {
          orderNumber: `MB-${1000 - generatedToday}`,
          total: Math.round(remainingTodayRevenue / remainingTodayOrders),
          itemCount: 2 + (index % 3),
          orderType: channel === 'Direct orders' ? 'table' : 'delivery',
          channel,
          customer: CUSTOMER_NAMES[index % CUSTOMER_NAMES.length],
          simulated: true,
        },
        createdAt: new Date(today.getFullYear(), today.getMonth(), today.getDate(), 8 + (index % 7), 5 + index),
      });
    }
  }

  const lastWeekExtraOrders = 266;
  const lastWeekExtraRevenue = 278000 - 38200;
  for (let index = 0; index < lastWeekExtraOrders; index += 1) {
    analyticsEvents.push({
      organizationId,
      type: 'order_submitted',
      data: {
        orderNumber: `MB-W${index + 1}`,
        total: Math.round(lastWeekExtraRevenue / lastWeekExtraOrders),
        itemCount: 1 + (index % 4),
        channel: ['Uber Eats', 'Wolt', 'Bolt Food', 'Direct orders'][index % 4],
        customer: CUSTOMER_NAMES[index % CUSTOMER_NAMES.length],
        simulated: true,
      },
      createdAt: new Date(Date.now() - (1 + (index % 7)) * 24 * 60 * 60 * 1000 - (index % 10) * 60 * 60 * 1000),
    });
  }

  for (const [index, [title, message, channel]] of NOTIFICATIONS.entries()) {
    analyticsEvents.push({
      organizationId,
      type: 'notification',
      data: {
        title,
        message,
        channel,
        restaurant: DEMO_ORG_NAME,
      },
      createdAt: new Date(Date.now() - (index + 1) * 6 * 60 * 1000),
    });
  }

  analyticsEvents.push({
    organizationId,
    type: 'demo_analytics_snapshot',
    data: {
      restaurant: {
        name: DEMO_ORG_NAME,
        type: 'Bakery + coffee + breakfast',
        location: 'Prague',
        tables: 12,
        channels: ['Uber Eats', 'Wolt', 'Bolt Food', 'Direct table ordering', 'Pickup orders'],
        pos: 'Poster POS',
        posStatus: 'connected',
      },
      today: {
        orders: 46,
        revenue: 38200,
        directOrders: 18,
        marketplaceOrders: 28,
      },
      lastWeek: {
        orders: 312,
        revenue: 278000,
      },
      channelBreakdown: {
        'Uber Eats': 8,
        Wolt: 10,
        'Bolt Food': 10,
        'Direct orders': 18,
      },
      tables: [
        { table: 1, activeOrders: 0, completedOrders: 3, cart: ['Avocado toast', 'Flat white', 'Cheesecake slice'] },
        { table: 3, activeOrders: 1, completedOrders: 1, cart: ['Cappuccino', 'Croissant', 'Avocado toast'] },
        { table: 6, activeOrders: 0, completedOrders: 2, cart: ['Ham and cheese croissant', 'Chai latte'] },
        { table: 8, activeOrders: 1, completedOrders: 0, cart: ['Breakfast bowl', 'Cappuccino'] },
        { table: 10, activeOrders: 0, completedOrders: 1, cart: ['Matcha latte', 'Pistachio cruffin'] },
      ],
      bestSellingItem: 'Cappuccino',
      topChannel: 'Wolt',
      peakHour: '09:00-11:00',
      averageOrderValue: 840,
    },
  });

  await db.insert(events).values(analyticsEvents);
}

async function seed() {
  console.log('Seeding Midnight Bakery demo database...');

  ({ db, client } = await import('../src/lib/db'));

  const org = await getOrCreateOrganization();
  await attachDemoUser(org.id);
  const location = await getOrCreateLocation(org.id);
  await getOrCreateMenu(location.id);
  const demoTables = await ensureTables(location.id);
  await ensureDemoOrders(location.id, org.id, demoTables);
  await ensureAnalyticsAndNotifications(org.id);

  console.log(`Demo data ready for ${DEMO_ORG_NAME}.`);
  console.log('Restaurant: Bakery + coffee + breakfast in Prague.');
  console.log('POS: Poster POS connected.');
  console.log('Tables: 12 with QR ordering URLs.');
  if (!process.env.DEMO_USER_ID) {
    console.log('Tip: set DEMO_USER_ID to attach Midnight Bakery to your Clerk user.');
  }

  await client.end();
}

seed().catch((error) => {
  console.error(error);
  void client?.end();
  process.exit(1);
});
