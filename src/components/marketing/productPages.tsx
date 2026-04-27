import type { ProductPageTemplateProps } from '@/components/marketing/ProductPageTemplate';
import type { Metadata } from 'next';

export type ProductPageSlug =
  | 'reservation-system'
  | 'collection-point'
  | 'crm'
  | 'loyalty-system'
  | 'reviews'
  | 'marketing-tools'
  | 'website-builder';

export const productPages = {
  'reservation-system': {
    eyebrow: 'Reservation system',
    title: (
      <>
        Turn bookings into a
        <br /> calmer service.
      </>
    ),
    description:
      'A modern booking flow with live availability, deposits, waitlists, and floor-aware pacing built for real hospitality teams.',
    heroAccent: 'amber',
    heroStats: [
      { label: 'No-show reduction', value: '-38%' },
      { label: 'Booking channels', value: 'All' },
      { label: 'Setup time', value: '<1 hr' },
      { label: 'Guest reminders', value: 'Auto' },
    ],
    keyFeatures: [
      {
        title: 'Live availability',
        description:
          'Open, close, or cap slots by room, daypart, service, and party size.',
      },
      {
        title: 'Deposits and cards',
        description:
          'Protect peak nights with deposits, card capture, and policy rules.',
      },
      {
        title: 'Floor-aware pacing',
        description:
          'Balance seatings against sections, table turns, and kitchen capacity.',
      },
      {
        title: 'Waitlist flow',
        description:
          'Text guests when a table opens and fill gaps without manual chasing.',
      },
      {
        title: 'Guest notes',
        description:
          'Remember allergies, birthdays, VIPs, preferences, and past visits.',
      },
      {
        title: 'Channel control',
        description:
          'Keep direct, Google, Instagram, and phone bookings in one book.',
      },
    ],
    deepDive: {
      eyebrow: 'Service planning',
      title: (
        <>
          Know the night
          <br /> before it starts.
        </>
      ),
      description:
        'Choise turns the reservation book into an operating plan for hosts, servers, managers, and the kitchen.',
      bullets: [
        { title: 'Shift notes', description: 'Brief the team before doors open.' },
        { title: 'Smart reminders', description: 'Confirm guests automatically.' },
        { title: 'Turn controls', description: 'Set realistic table durations.' },
        { title: 'Private dining', description: 'Handle deposits and minimums.' },
      ],
      accent: 'sky',
    },
    faqs: [
      {
        q: 'Can I take deposits for only some bookings?',
        a: 'Yes. Set rules by party size, service, date, or special event.',
      },
      {
        q: 'Does it support waitlists?',
        a: 'Yes. Guests can join online and your host can notify them by SMS.',
      },
      {
        q: 'Can staff edit bookings manually?',
        a: 'Yes. Hosts can add, move, tag, and override reservations with permissions.',
      },
    ],
  },
  'collection-point': {
    eyebrow: 'Collection Point',
    title: (
      <>
        Pickup orders without
        <br /> the counter chaos.
      </>
    ),
    description:
      'A clear collection workflow for takeout shelves, pickup windows, food halls, campuses, and high-volume counters.',
    heroAccent: 'emerald',
    heroStats: [
      { label: 'Queue time', value: '-52%' },
      { label: 'Order status', value: 'Live' },
      { label: 'Pickup slots', value: 'Smart' },
      { label: 'Missed handoffs', value: '-31%' },
    ],
    keyFeatures: [
      {
        title: 'Pickup screens',
        description: 'Show preparing, ready, and collected orders on any display.',
      },
      {
        title: 'Guest notifications',
        description: 'Send SMS or email the moment an order is ready.',
      },
      {
        title: 'Capacity windows',
        description: 'Throttle pickup slots around kitchen load and staffing.',
      },
      {
        title: 'Shelf labels',
        description: 'Print clear labels with codes, names, items, and times.',
      },
      {
        title: 'Proof of pickup',
        description: 'Mark handoffs, prevent duplicate collection, and audit issues.',
      },
      {
        title: 'Multi-brand routing',
        description: 'Route virtual brands to one shared pickup experience.',
      },
    ],
    deepDive: {
      eyebrow: 'Throughput',
      title: (
        <>
          A calmer handoff
          <br /> at peak volume.
        </>
      ),
      description:
        'Collection Point keeps guests informed and gives staff one simple view of what is cooking, ready, and already gone.',
      bullets: [
        { title: 'Kitchen sync', description: 'Ready status follows prep flow.' },
        { title: 'Guest codes', description: 'Short codes make handoff quick.' },
        { title: 'Delay messaging', description: 'Update guests before they ask.' },
        { title: 'Venue screens', description: 'Run on tablets or wall displays.' },
      ],
      accent: 'indigo',
    },
    faqs: [
      {
        q: 'Does this work for delivery pickup too?',
        a: 'Yes. Couriers, guests, and staff can share the same ready-order workflow.',
      },
      {
        q: 'Do I need special screens?',
        a: 'No. Any browser-based tablet, laptop, or display can run the collection view.',
      },
      {
        q: 'Can guests pick a time slot?',
        a: 'Yes. Time slots can adjust automatically as kitchen capacity changes.',
      },
    ],
  },
  crm: {
    eyebrow: 'CRM',
    title: (
      <>
        Know every guest
        <br /> before they sit down.
      </>
    ),
    description:
      'Unify orders, bookings, payments, feedback, and preferences into one hospitality-grade customer profile.',
    heroAccent: 'indigo',
    heroStats: [
      { label: 'Guest profiles', value: 'Unified' },
      { label: 'Segments', value: 'Live' },
      { label: 'Imports', value: 'CSV' },
      { label: 'Consent tools', value: 'Built-in' },
    ],
    keyFeatures: [
      {
        title: 'Single guest profile',
        description: 'See bookings, spend, visits, notes, loyalty, and reviews together.',
      },
      {
        title: 'Smart segments',
        description: 'Build audiences from visit frequency, spend, recency, and habits.',
      },
      {
        title: 'Consent tracking',
        description: 'Store marketing consent and preferences with every profile.',
      },
      {
        title: 'Staff notes',
        description: 'Keep VIP details useful without spreading them across notebooks.',
      },
      {
        title: 'Win-back lists',
        description: 'Find regulars who have gone quiet before they are gone for good.',
      },
      {
        title: 'Multi-location history',
        description: 'Recognize guests across every venue in your group.',
      },
    ],
    deepDive: {
      eyebrow: 'Guest memory',
      title: (
        <>
          Hospitality that
          <br /> remembers.
        </>
      ),
      description:
        'Give managers and floor teams the context they need to make repeat guests feel seen without digging through separate systems.',
      bullets: [
        { title: 'Visit timeline', description: 'Every touchpoint in order.' },
        { title: 'Spend insights', description: 'Know value by venue and channel.' },
        { title: 'Preference tags', description: 'Diet, seating, drinks, birthdays.' },
        { title: 'Export ready', description: 'Keep your data portable.' },
      ],
      accent: 'emerald',
    },
    faqs: [
      {
        q: 'Can I import an existing customer list?',
        a: 'Yes. Import CSV lists and merge duplicates into existing guest profiles.',
      },
      {
        q: 'Does it include marketing consent?',
        a: 'Yes. Consent, opt-outs, and preferences are tracked per guest.',
      },
      {
        q: 'Can teams see profiles across locations?',
        a: 'Yes, with role-based controls for multi-location groups.',
      },
    ],
  },
  'loyalty-system': {
    eyebrow: 'Loyalty system',
    title: (
      <>
        Rewards guests come
        <br /> back to use.
      </>
    ),
    description:
      'Points, perks, tiers, passes, and targeted rewards that work across dine-in, takeaway, delivery, and bookings.',
    heroAccent: 'rose',
    heroStats: [
      { label: 'Repeat visits', value: '+24%' },
      { label: 'Reward types', value: '6' },
      { label: 'Channels', value: 'All' },
      { label: 'Cards needed', value: 'None' },
    ],
    keyFeatures: [
      {
        title: 'Points and tiers',
        description: 'Reward spend, visits, items, birthdays, and campaign actions.',
      },
      {
        title: 'Digital wallet passes',
        description: 'Let guests keep perks in Apple Wallet or Google Wallet.',
      },
      {
        title: 'Automated rewards',
        description: 'Trigger rewards after milestones, quiet periods, or big visits.',
      },
      {
        title: 'Venue-level controls',
        description: 'Run group-wide loyalty with local offers and exclusions.',
      },
      {
        title: 'Referral rewards',
        description: 'Turn regulars into advocates with trackable invites.',
      },
      {
        title: 'Fraud controls',
        description: 'Limit abuse with redemptions, caps, and staff approvals.',
      },
    ],
    deepDive: {
      eyebrow: 'Retention',
      title: (
        <>
          Loyalty without
          <br /> the plastic card.
        </>
      ),
      description:
        'Build a program that feels native to every guest journey, from first QR scan to their tenth booking.',
      bullets: [
        { title: 'Cross-channel earning', description: 'Dine-in, delivery, pickup.' },
        { title: 'Reward wallet', description: 'Visible at checkout and booking.' },
        { title: 'VIP tiers', description: 'Unlock perks automatically.' },
        { title: 'Campaign sync', description: 'Pair rewards with CRM segments.' },
      ],
      accent: 'amber',
    },
    faqs: [
      {
        q: 'Can loyalty work without an app?',
        a: 'Yes. Guests can join and redeem through web checkout, QR flows, and wallet passes.',
      },
      {
        q: 'Can I run different offers by location?',
        a: 'Yes. Offers can be group-wide, location-specific, or limited to channels.',
      },
      {
        q: 'Does it connect to CRM segments?',
        a: 'Yes. Target rewards to lapsing guests, VIPs, first timers, or any live segment.',
      },
    ],
  },
  reviews: {
    eyebrow: 'Reviews',
    title: (
      <>
        Turn feedback into
        <br /> better nights.
      </>
    ),
    description:
      'Collect private feedback, route issues to managers, and grow public reviews from the happiest guests.',
    heroAccent: 'sky',
    heroStats: [
      { label: 'Response time', value: '-64%' },
      { label: 'Review lift', value: '+41%' },
      { label: 'Alerts', value: 'Live' },
      { label: 'Surveys', value: 'Auto' },
    ],
    keyFeatures: [
      {
        title: 'Private surveys',
        description: 'Ask the right question after payments, orders, or bookings.',
      },
      {
        title: 'Review routing',
        description: 'Happy guests see public review prompts at the right moment.',
      },
      {
        title: 'Manager alerts',
        description: 'Escalate low scores instantly before the story spreads.',
      },
      {
        title: 'Topic analysis',
        description: 'Spot trends in food, speed, service, ambience, and value.',
      },
      {
        title: 'Reply workspace',
        description: 'Draft, assign, and track responses from one place.',
      },
      {
        title: 'Location benchmarks',
        description: 'Compare review trends across venues, channels, and teams.',
      },
    ],
    deepDive: {
      eyebrow: 'Reputation',
      title: (
        <>
          Catch issues while
          <br /> they are still small.
        </>
      ),
      description:
        'Reviews turns scattered feedback into an operating signal for managers, marketing teams, and owners.',
      bullets: [
        { title: 'Post-visit surveys', description: 'Timed after the guest journey.' },
        { title: 'Service recovery', description: 'Assign follow-up and track closure.' },
        { title: 'Public prompts', description: 'Grow reviews without spamming.' },
        { title: 'Weekly digest', description: 'Know what changed this week.' },
      ],
      accent: 'rose',
    },
    faqs: [
      {
        q: 'Can I choose when surveys are sent?',
        a: 'Yes. Trigger surveys after payment, pickup, delivery, or a completed booking.',
      },
      {
        q: 'Does it post reviews automatically?',
        a: 'No. Guests choose where to post. Choise simply routes happy guests to public channels.',
      },
      {
        q: 'Can managers get alerts?',
        a: 'Yes. Low scores or specific topics can notify the right manager instantly.',
      },
    ],
  },
  'marketing-tools': {
    eyebrow: 'Marketing tools',
    title: (
      <>
        Fill quiet slots
        <br /> without discounting blind.
      </>
    ),
    description:
      'Campaigns, automations, vouchers, and audiences designed around restaurant moments, not generic ecommerce funnels.',
    heroAccent: 'emerald',
    heroStats: [
      { label: 'Campaign setup', value: '5 min' },
      { label: 'Channels', value: 'Email/SMS' },
      { label: 'Audience sync', value: 'Live' },
      { label: 'Attribution', value: 'Orders' },
    ],
    keyFeatures: [
      {
        title: 'Campaign builder',
        description: 'Send polished offers to guests without leaving Choise.',
      },
      {
        title: 'Automations',
        description: 'Win-back, birthday, first-order, VIP, and abandoned cart flows.',
      },
      {
        title: 'Vouchers',
        description: 'Create codes with caps, dates, channels, and location rules.',
      },
      {
        title: 'Audience targeting',
        description: 'Use CRM and loyalty behavior to reach the right guests.',
      },
      {
        title: 'Booking campaigns',
        description: 'Push slow services, tasting menus, private dining, and events.',
      },
      {
        title: 'Revenue attribution',
        description: 'See orders, bookings, and spend driven by every campaign.',
      },
    ],
    deepDive: {
      eyebrow: 'Demand shaping',
      title: (
        <>
          Market around
          <br /> real capacity.
        </>
      ),
      description:
        'Choise connects marketing to the actual operating day, so campaigns can support the services and channels that need demand.',
      bullets: [
        { title: 'Quiet-day targeting', description: 'Fill gaps before they hurt.' },
        { title: 'Segment offers', description: 'Reward without training discounts.' },
        { title: 'Menu-led promos', description: 'Promote high-margin items.' },
        { title: 'Channel goals', description: 'Drive direct delivery or bookings.' },
      ],
      accent: 'indigo',
    },
    faqs: [
      {
        q: 'Can I send SMS and email?',
        a: 'Yes. Use either channel, with consent and opt-outs managed in CRM.',
      },
      {
        q: 'Can offers be limited by location?',
        a: 'Yes. Campaigns and vouchers can target specific venues and channels.',
      },
      {
        q: 'Does it track revenue?',
        a: 'Yes. Campaign results connect back to direct orders, bookings, and guest spend.',
      },
    ],
  },
  'website-builder': {
    eyebrow: 'Website builder',
    title: (
      <>
        A restaurant website
        <br /> that actually sells.
      </>
    ),
    description:
      'Launch a fast, branded, mobile-first site with menus, bookings, ordering, events, SEO, and analytics already wired in.',
    heroAccent: 'indigo',
    heroStats: [
      { label: 'Launch time', value: '1 day' },
      { label: 'Core Web Vitals', value: 'Fast' },
      { label: 'Templates', value: 'Premium' },
      { label: 'Code needed', value: 'None' },
    ],
    keyFeatures: [
      {
        title: 'Brand-first pages',
        description: 'Make a site that feels like your venue, not a directory listing.',
      },
      {
        title: 'Menu sync',
        description: 'Publish live menus from the same source guests scan in venue.',
      },
      {
        title: 'Booking blocks',
        description: 'Add reservation flows, deposits, events, and private dining.',
      },
      {
        title: 'Direct ordering',
        description: 'Sell takeaway and delivery from your own domain.',
      },
      {
        title: 'SEO foundations',
        description: 'Structured pages for location, cuisine, menus, and events.',
      },
      {
        title: 'Analytics included',
        description: 'Track visits, clicks, bookings, orders, and campaign traffic.',
      },
    ],
    deepDive: {
      eyebrow: 'Digital front door',
      title: (
        <>
          Your site should
          <br /> earn its place.
        </>
      ),
      description:
        'Website Builder keeps your public presence connected to the systems that run the venue, so updates stay accurate everywhere.',
      bullets: [
        { title: 'Live content', description: 'Menus, hours, offers, and events.' },
        { title: 'Conversion blocks', description: 'Order, reserve, enquire, join.' },
        { title: 'Multi-location', description: 'One brand site, local pages.' },
        { title: 'No plugin sprawl', description: 'Core flows are built in.' },
      ],
      accent: 'emerald',
    },
    faqs: [
      {
        q: 'Can I use my own domain?',
        a: 'Yes. Connect your domain and keep ordering and booking on-brand.',
      },
      {
        q: 'Does it replace my current website?',
        a: 'It can, but you can also use it for campaign pages or location pages first.',
      },
      {
        q: 'Can multiple locations share one site?',
        a: 'Yes. Build one brand site with location-specific menus, hours, and CTAs.',
      },
    ],
  },
} satisfies Record<ProductPageSlug, ProductPageTemplateProps>;

export const productMetadata = {
  'reservation-system': {
    title: 'Reservation system',
    description:
      'Modern restaurant reservations with live availability, deposits, waitlists, floor-aware pacing, and guest notes.',
  },
  'collection-point': {
    title: 'Collection Point',
    description:
      'A clear pickup and collection workflow for takeaway shelves, pickup windows, food halls, campuses, and high-volume counters.',
  },
  crm: {
    title: 'Restaurant CRM',
    description:
      'Unify bookings, orders, payments, feedback, loyalty, and preferences into one hospitality-grade guest profile.',
  },
  'loyalty-system': {
    title: 'Restaurant loyalty system',
    description:
      'Points, perks, tiers, passes, referrals, and targeted rewards for dine-in, takeaway, delivery, and bookings.',
  },
  reviews: {
    title: 'Restaurant reviews',
    description:
      'Collect guest feedback, route issues to managers, and grow public reviews from your happiest customers.',
  },
  'marketing-tools': {
    title: 'Restaurant marketing tools',
    description:
      'Campaigns, automations, vouchers, audiences, and revenue attribution designed for hospitality teams.',
  },
  'website-builder': {
    title: 'Restaurant website builder',
    description:
      'Launch a fast, branded restaurant website with menus, bookings, ordering, events, SEO, and analytics.',
  },
} satisfies Record<ProductPageSlug, Metadata>;
