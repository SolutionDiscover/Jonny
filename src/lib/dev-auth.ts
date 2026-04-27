import type { ThemeSettings } from './theme';

export const DEV_AUTH_BYPASS =
  process.env.NEXT_PUBLIC_DEV_AUTH_BYPASS === 'true';

export const MOCK_DEV_ORG_ID = '00000000-0000-4000-8000-000000000001';
export const MOCK_DEV_LOCATION_ID = '00000000-0000-4000-8000-000000000101';
export const MOCK_DEV_TABLE_ID = '00000000-0000-4000-8000-000000000201';

export const mockDevUser = {
  id: 'dev_user_choise_owner',
  email: 'owner@dev.choise.local',
  fullName: 'Dev Owner',
  role: 'OWNER' as const,
  organizationId: MOCK_DEV_ORG_ID,
  restaurantName: 'Choise Demo Bistro',
  businessName: 'Choise Demo Bistro',
};

export const mockDevOrganization = {
  id: MOCK_DEV_ORG_ID,
  name: mockDevUser.businessName,
  stripeId: null,
  currency: 'GBP',
  createdAt: new Date('2026-01-01T00:00:00.000Z'),
};

export const mockDevLocation = {
  id: MOCK_DEV_LOCATION_ID,
  organizationId: MOCK_DEV_ORG_ID,
  name: 'Main Dining Room',
  address: '1 Demo Street, London',
  cuisine: 'Modern British',
  qrCodeUrl: null,
};

export const mockDevTable = {
  id: MOCK_DEV_TABLE_ID,
  locationId: MOCK_DEV_LOCATION_ID,
  number: 12,
  qrCodeUrl: null,
};

export function getSafeAuthState() {
  return {
    isDevBypass: DEV_AUTH_BYPASS,
    isSignedIn: DEV_AUTH_BYPASS,
    user: DEV_AUTH_BYPASS ? mockDevUser : null,
    organization: DEV_AUTH_BYPASS ? mockDevOrganization : null,
    location: DEV_AUTH_BYPASS ? mockDevLocation : null,
    table: DEV_AUTH_BYPASS ? mockDevTable : null,
  };
}

export const mockDevMenuItems = [
  {
    id: '00000000-0000-4000-8000-000000000401',
    name: 'Charred hispi cabbage',
    description: 'Miso butter, crispy shallots, lime.',
    price: 950,
    section: 'Small plates',
    isAvailable: true,
  },
  {
    id: '00000000-0000-4000-8000-000000000402',
    name: 'Market fish',
    description: 'Brown butter potatoes, greens, lemon.',
    price: 2450,
    section: 'Mains',
    isAvailable: true,
  },
  {
    id: '00000000-0000-4000-8000-000000000403',
    name: 'Chocolate tart',
    description: 'Creme fraiche and sea salt.',
    price: 800,
    section: 'Desserts',
    isAvailable: true,
  },
];

export const mockDevMenus = [
  {
    id: '00000000-0000-4000-8000-000000000501',
    name: 'Dinner Menu',
    sections: [
      {
        id: '00000000-0000-4000-8000-000000000601',
        name: 'Small plates',
        items: [mockDevMenuItems[0]],
      },
      {
        id: '00000000-0000-4000-8000-000000000602',
        name: 'Mains',
        items: [mockDevMenuItems[1]],
      },
      {
        id: '00000000-0000-4000-8000-000000000603',
        name: 'Desserts',
        items: [mockDevMenuItems[2]],
      },
    ],
  },
];

export const mockDevOrders = [
  {
    id: '00000000-0000-4000-8000-000000000701',
    locationId: MOCK_DEV_LOCATION_ID,
    tableId: MOCK_DEV_TABLE_ID,
    tableNumber: mockDevTable.number,
    status: 'PENDING',
    total: 3400,
    createdAt: new Date('2026-04-18T12:25:00.000Z'),
    items: [
      {
        id: '00000000-0000-4000-8000-000000000801',
        quantity: 1,
        menuItem: { name: mockDevMenuItems[0].name, price: mockDevMenuItems[0].price },
      },
      {
        id: '00000000-0000-4000-8000-000000000802',
        quantity: 1,
        menuItem: { name: mockDevMenuItems[1].name, price: mockDevMenuItems[1].price },
      },
    ],
  },
  {
    id: '00000000-0000-4000-8000-000000000702',
    locationId: MOCK_DEV_LOCATION_ID,
    tableId: MOCK_DEV_TABLE_ID,
    tableNumber: mockDevTable.number,
    status: 'READY',
    total: 1750,
    createdAt: new Date('2026-04-18T12:10:00.000Z'),
    items: [
      {
        id: '00000000-0000-4000-8000-000000000803',
        quantity: 1,
        menuItem: { name: mockDevMenuItems[0].name, price: mockDevMenuItems[0].price },
      },
      {
        id: '00000000-0000-4000-8000-000000000804',
        quantity: 1,
        menuItem: { name: mockDevMenuItems[2].name, price: mockDevMenuItems[2].price },
      },
    ],
  },
];

export const mockDevEvents = [
  {
    id: '00000000-0000-4000-8000-000000000901',
    organizationId: MOCK_DEV_ORG_ID,
    type: 'order_submitted',
    data: { orderId: mockDevOrders[0].id, total: mockDevOrders[0].total, itemCount: 2 },
    createdAt: new Date('2026-04-18T12:25:00.000Z'),
  },
  {
    id: '00000000-0000-4000-8000-000000000902',
    organizationId: MOCK_DEV_ORG_ID,
    type: 'order_submitted',
    data: { orderId: mockDevOrders[1].id, total: mockDevOrders[1].total, itemCount: 2 },
    createdAt: new Date('2026-04-18T12:10:00.000Z'),
  },
  {
    id: '00000000-0000-4000-8000-000000000903',
    organizationId: MOCK_DEV_ORG_ID,
    type: 'order_status_changed',
    data: { orderId: mockDevOrders[1].id, newStatus: 'READY' },
    createdAt: new Date('2026-04-18T12:18:00.000Z'),
  },
];

export const mockDevThemeSettings: ThemeSettings = {
  templateId: 'bistro-classic',
  primaryColor: '#18181b',
  accentColor: '#0f766e',
  fontStyle: 'editorial',
  coverImageUrl: '',
  logoUrl: '',
  logoText: 'Choise Demo Bistro',
  backgroundStyle: 'warm',
  menuCardStyle: 'soft',
  buttonStyle: 'solid',
  showHero: true,
  showStory: true,
  showPopular: true,
  showDietaryBadges: true,
};

type MockDevThemeStore = {
  draftSettings: ThemeSettings;
  publishedSettings: ThemeSettings;
  publishedAt: string;
};

const globalStore = globalThis as typeof globalThis & {
  __choiseMockDevThemeStore?: MockDevThemeStore;
};

function getStore() {
  globalStore.__choiseMockDevThemeStore ??= {
    draftSettings: mockDevThemeSettings,
    publishedSettings: mockDevThemeSettings,
    publishedAt: '2026-04-18T12:00:00.000Z',
  };

  return globalStore.__choiseMockDevThemeStore;
}

export function getMockDevThemeRecord() {
  const store = getStore();
  return {
    draftSettings: store.draftSettings,
    publishedSettings: store.publishedSettings,
    publishedAt: store.publishedAt,
  };
}

export function saveMockDevDraftTheme(settings: ThemeSettings) {
  getStore().draftSettings = settings;
  return getMockDevThemeRecord();
}

export function publishMockDevTheme(settings: ThemeSettings) {
  const store = getStore();
  store.draftSettings = settings;
  store.publishedSettings = settings;
  store.publishedAt = new Date().toISOString();
  return getMockDevThemeRecord();
}
