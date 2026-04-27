import type { IndustryPageTemplateProps } from '@/components/marketing/IndustryPageTemplate';
import type { Metadata } from 'next';

export type IndustryPageSlug =
  | 'restaurants'
  | 'cafes'
  | 'bars'
  | 'hotels'
  | 'ghost-kitchens'
  | 'chains';

const coreProducts = [
  {
    title: 'QR online menu',
    description: 'A live digital menu guests can browse from any table.',
    href: '/products/qr-online-menu',
  },
  {
    title: 'QR Orders to table',
    description: 'Let guests order without waiting for a server.',
    href: '/products/qr-orders-to-table',
  },
  {
    title: 'QR pay at table',
    description: 'Split, tip, and pay with one scan.',
    href: '/products/qr-pay-at-table',
  },
];

export const industryPages = {
  restaurants: {
    eyebrow: 'Restaurants',
    title: (
      <>
        Service that moves
        <br /> with the room.
      </>
    ),
    description:
      'For full-service restaurants that need bookings, table ordering, payments, delivery, loyalty, and guest memory in one place.',
    heroAccent: 'indigo',
    heroStats: [
      { label: 'Table turn', value: '-9 min' },
      { label: 'Ticket lift', value: '+18%' },
      { label: 'Channels', value: 'Unified' },
      { label: 'Setup', value: '<1 hr' },
    ],
    relevantProducts: [
      ...coreProducts,
      {
        title: 'Reservation system',
        description: 'Manage bookings, deposits, floor pacing, and waitlists.',
        href: '/products/reservation-system',
      },
      {
        title: 'CRM',
        description: 'Remember guests across visits, spend, notes, and feedback.',
        href: '/products/crm',
      },
      {
        title: 'Loyalty system',
        description: 'Reward repeat visits across dine-in and direct ordering.',
        href: '/products/loyalty-system',
      },
    ],
    deepDive: {
      eyebrow: 'Dining room control',
      title: (
        <>
          Keep service personal,
          <br /> even when it is busy.
        </>
      ),
      description:
        'Choise removes the slow admin around ordering, payments, and reservations so your team can spend more time on hospitality.',
      bullets: [
        { title: 'Floor pacing', description: 'Balance walk-ins, bookings, and QR orders.' },
        { title: 'Server visibility', description: 'Know when guests need help.' },
        { title: 'Guest context', description: 'Spot VIPs and repeat guests.' },
        { title: 'Direct revenue', description: 'Keep orders and data in your brand.' },
      ],
      accent: 'emerald',
    },
    quote: {
      body: 'The floor feels calmer because staff are not stuck waiting for card machines or repeating the same menu questions.',
      name: 'Mara',
      role: 'General manager, neighborhood bistro',
    },
  },
  cafes: {
    eyebrow: 'Cafes',
    title: (
      <>
        Move the morning rush
        <br /> without losing warmth.
      </>
    ),
    description:
      'For cafes, bakeries, and quick-service spots that need fast menus, pickup windows, loyalty, and repeat guest growth.',
    heroAccent: 'amber',
    heroStats: [
      { label: 'Queue time', value: '-52%' },
      { label: 'Repeat visits', value: '+24%' },
      { label: 'Pickup slots', value: 'Smart' },
      { label: 'Menu edits', value: 'Live' },
    ],
    relevantProducts: [
      {
        title: 'Collection Point',
        description: 'Run pickup orders without crowding the counter.',
        href: '/products/collection-point',
      },
      {
        title: 'QR Orders to table',
        description: 'Let guests order from seats, patios, and counters.',
        href: '/products/qr-orders-to-table',
      },
      {
        title: 'Loyalty system',
        description: 'Reward regular visits without plastic cards.',
        href: '/products/loyalty-system',
      },
      {
        title: 'Marketing tools',
        description: 'Bring guests back for quiet afternoons and seasonal drops.',
        href: '/products/marketing-tools',
      },
      {
        title: 'Website builder',
        description: 'Publish menus, hours, catering, and order links fast.',
        href: '/products/website-builder',
      },
      {
        title: 'CRM',
        description: 'Know regulars, preferences, and visit frequency.',
        href: '/products/crm',
      },
    ],
    deepDive: {
      eyebrow: 'High-frequency habits',
      title: (
        <>
          Make the next visit
          <br /> feel obvious.
        </>
      ),
      description:
        'Choise helps cafes protect speed at peak times and create reasons for guests to return between rushes.',
      bullets: [
        { title: 'Pickup flow', description: 'Ready screens and guest notifications.' },
        { title: 'Routine rewards', description: 'Coffee passes, points, and perks.' },
        { title: 'Limited drops', description: 'Promote bakery specials and events.' },
        { title: 'Accurate menus', description: 'Hide sold-out items instantly.' },
      ],
      accent: 'rose',
    },
  },
  bars: {
    eyebrow: 'Bars',
    title: (
      <>
        Faster rounds,
        <br /> cleaner tabs.
      </>
    ),
    description:
      'For bars and pubs that need QR ordering, pay-at-table, tabs, event campaigns, and fewer queues at peak hours.',
    heroAccent: 'rose',
    heroStats: [
      { label: 'Payment time', value: '-64%' },
      { label: 'Tab clarity', value: 'Live' },
      { label: 'Tip lift', value: '+22%' },
      { label: 'Event promos', value: 'Built-in' },
    ],
    relevantProducts: [
      {
        title: 'QR Orders to table',
        description: 'Let guests order another round without leaving their seat.',
        href: '/products/qr-orders-to-table',
      },
      {
        title: 'QR pay at table',
        description: 'Split rounds, close tabs, and tip in seconds.',
        href: '/products/qr-pay-at-table',
      },
      {
        title: 'Marketing tools',
        description: 'Promote quiz nights, sports fixtures, and happy hours.',
        href: '/products/marketing-tools',
      },
      {
        title: 'Reviews',
        description: 'Spot service issues and grow stronger local reputation.',
        href: '/products/reviews',
      },
      {
        title: 'Loyalty system',
        description: 'Reward regulars and event guests with targeted perks.',
        href: '/products/loyalty-system',
      },
      {
        title: 'Website builder',
        description: 'Publish events, menus, bookings, and private hire pages.',
        href: '/products/website-builder',
      },
    ],
    deepDive: {
      eyebrow: 'Peak nights',
      title: (
        <>
          Keep the bar moving
          <br /> when the room is full.
        </>
      ),
      description:
        'Guests can order, reorder, split, and pay without joining a queue, while staff keep visibility over every tab.',
      bullets: [
        { title: 'Round reorders', description: 'Make repeat rounds fast.' },
        { title: 'Smart tipping', description: 'Prompt at the right moment.' },
        { title: 'Event demand', description: 'Fill nights with campaigns.' },
        { title: 'Service alerts', description: 'Know when a table needs help.' },
      ],
      accent: 'sky',
    },
  },
  hotels: {
    eyebrow: 'Hotels',
    title: (
      <>
        Every outlet,
        <br /> one guest experience.
      </>
    ),
    description:
      'For hotels running room service, restaurants, bars, lounges, poolside ordering, events, and guest feedback across one property.',
    heroAccent: 'emerald',
    heroStats: [
      { label: 'Outlets', value: 'Unified' },
      { label: 'Room service', value: 'QR' },
      { label: 'Guest profiles', value: 'Shared' },
      { label: 'Reporting', value: 'Live' },
    ],
    relevantProducts: [
      {
        title: 'QR online menu',
        description: 'Show outlet menus, room service, minibar, and amenities.',
        href: '/products/qr-online-menu',
      },
      {
        title: 'QR Orders to table',
        description: 'Run poolside, lounge, terrace, and room-service ordering.',
        href: '/products/qr-orders-to-table',
      },
      {
        title: 'QR pay at table',
        description: 'Support fast checkout and optional room-charge workflows.',
        href: '/products/qr-pay-at-table',
      },
      {
        title: 'Reservation system',
        description: 'Manage dining bookings, events, and private rooms.',
        href: '/products/reservation-system',
      },
      {
        title: 'CRM',
        description: 'Understand guest spend and preferences across outlets.',
        href: '/products/crm',
      },
      {
        title: 'Reviews',
        description: 'Collect feedback by outlet, stay, and service moment.',
        href: '/products/reviews',
      },
    ],
    deepDive: {
      eyebrow: 'Property operations',
      title: (
        <>
          Connect the guest
          <br /> journey end to end.
        </>
      ),
      description:
        'Choise gives every outlet a shared digital layer while still letting each team run its own menu, hours, and service flow.',
      bullets: [
        { title: 'Outlet menus', description: 'Different menus, one platform.' },
        { title: 'Room QR codes', description: 'Order without downloading an app.' },
        { title: 'Shared profiles', description: 'See preferences across outlets.' },
        { title: 'Manager reporting', description: 'Compare service lines quickly.' },
      ],
      accent: 'indigo',
    },
  },
  'ghost-kitchens': {
    eyebrow: 'Ghost kitchens',
    title: (
      <>
        Run many brands
        <br /> from one kitchen.
      </>
    ),
    description:
      'For delivery-first and virtual-brand operators that need direct ordering, collection points, capacity controls, and clean customer data.',
    heroAccent: 'sky',
    heroStats: [
      { label: 'Brands', value: 'Multi' },
      { label: 'Commission', value: '0%' },
      { label: 'Pickup flow', value: 'Live' },
      { label: 'Capacity', value: 'Smart' },
    ],
    relevantProducts: [
      {
        title: 'Delivery & Takeaway',
        description: 'Own your direct ordering channel and keep the margin.',
        href: '/products/delivery-takeaway',
      },
      {
        title: 'Collection Point',
        description: 'Coordinate guest and courier pickup from one screen.',
        href: '/products/collection-point',
      },
      {
        title: 'Website builder',
        description: 'Launch brand pages and direct order funnels quickly.',
        href: '/products/website-builder',
      },
      {
        title: 'Marketing tools',
        description: 'Drive repeat orders without marketplace dependency.',
        href: '/products/marketing-tools',
      },
      {
        title: 'CRM',
        description: 'Keep customer data across every virtual brand.',
        href: '/products/crm',
      },
      {
        title: 'Reviews',
        description: 'Track brand reputation and service issues by channel.',
        href: '/products/reviews',
      },
    ],
    deepDive: {
      eyebrow: 'Direct demand',
      title: (
        <>
          Less marketplace rent,
          <br /> more owned margin.
        </>
      ),
      description:
        'Choise lets ghost kitchens keep marketplace channels while building direct revenue and operational control around them.',
      bullets: [
        { title: 'Virtual brands', description: 'Separate menus, shared kitchen.' },
        { title: 'Capacity windows', description: 'Protect prep time at peak.' },
        { title: 'Courier handoff', description: 'Clear ready screens and codes.' },
        { title: 'Customer ownership', description: 'Remarket to direct guests.' },
      ],
      accent: 'amber',
    },
  },
  chains: {
    eyebrow: 'Chains',
    title: (
      <>
        Brand control
        <br /> at every location.
      </>
    ),
    description:
      'For multi-location groups that need central control, local flexibility, unified reporting, and consistent guest journeys.',
    heroAccent: 'indigo',
    heroStats: [
      { label: 'Locations', value: 'Unlimited' },
      { label: 'Roles', value: 'Granular' },
      { label: 'Reporting', value: 'Group' },
      { label: 'Menus', value: 'Local' },
    ],
    relevantProducts: [
      {
        title: 'Website builder',
        description: 'Run brand sites with location-specific menus and hours.',
        href: '/products/website-builder',
      },
      {
        title: 'CRM',
        description: 'Unify guest history across venues and channels.',
        href: '/products/crm',
      },
      {
        title: 'Loyalty system',
        description: 'Reward guests across the group with local controls.',
        href: '/products/loyalty-system',
      },
      {
        title: 'Marketing tools',
        description: 'Launch national campaigns with local targeting.',
        href: '/products/marketing-tools',
      },
      {
        title: 'Reviews',
        description: 'Benchmark feedback and service issues by location.',
        href: '/products/reviews',
      },
      {
        title: 'Delivery & Takeaway',
        description: 'Centralize direct ordering while preserving local operations.',
        href: '/products/delivery-takeaway',
      },
    ],
    deepDive: {
      eyebrow: 'Group operations',
      title: (
        <>
          Central standards,
          <br /> local execution.
        </>
      ),
      description:
        'Choise gives head office the controls it needs while letting each location adapt menus, service flows, and campaigns to the day.',
      bullets: [
        { title: 'Role controls', description: 'Head office, regional, local.' },
        { title: 'Menu inheritance', description: 'Global items with local edits.' },
        { title: 'Benchmarking', description: 'Compare locations in context.' },
        { title: 'Rollout support', description: 'Launch by region or wave.' },
      ],
      accent: 'emerald',
    },
    quote: {
      body: 'We can launch a campaign across the estate and still let each manager adapt stock, timing, and local notes.',
      name: 'Leon',
      role: 'Operations lead, multi-site group',
    },
  },
} satisfies Record<IndustryPageSlug, IndustryPageTemplateProps>;

export const industryMetadata = {
  restaurants: {
    title: 'Restaurant software',
    description:
      'Choise gives full-service restaurants table ordering, pay-at-table, reservations, delivery, loyalty, and guest CRM in one platform.',
  },
  cafes: {
    title: 'Cafe software',
    description:
      'Run cafe pickup, QR ordering, loyalty, direct marketing, menu updates, and guest profiles from one hospitality platform.',
  },
  bars: {
    title: 'Bar and pub software',
    description:
      'Help bars and pubs run QR ordering, pay-at-table, event campaigns, loyalty, reviews, and faster service.',
  },
  hotels: {
    title: 'Hotel dining software',
    description:
      'Connect hotel room service, restaurants, bars, lounges, bookings, feedback, and guest profiles across every outlet.',
  },
  'ghost-kitchens': {
    title: 'Ghost kitchen software',
    description:
      'Run direct ordering, collection points, virtual brands, customer data, marketing, and reviews for delivery-first kitchens.',
  },
  chains: {
    title: 'Restaurant chain software',
    description:
      'Centralize brand control, local menus, CRM, loyalty, reviews, marketing, reporting, and direct ordering for multi-location groups.',
  },
} satisfies Record<IndustryPageSlug, Metadata>;
