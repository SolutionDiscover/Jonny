export type Viewport = 'mobile' | 'desktop';
export type BackgroundStyle = 'clean' | 'warm' | 'photo' | 'pattern';
export type CardStyle = 'soft' | 'outlined' | 'editorial';
export type ButtonStyle = 'solid' | 'outline' | 'pill';
export type FontStyle = 'modern' | 'editorial' | 'friendly';
export type DesignPlanTier = 'standard' | 'premium';

export interface Template {
  id: string;
  name: string;
  description: string;
  bestFor: string;
  commercialAngle: string;
  signature: string;
  tier: DesignPlanTier;
  primary: string;
  accent: string;
  background: BackgroundStyle;
  card: CardStyle;
  button: ButtonStyle;
  font: FontStyle;
}

export interface ThemeSettings {
  templateId: string;
  primaryColor: string;
  accentColor: string;
  fontStyle: FontStyle;
  coverImageUrl: string;
  logoUrl: string;
  logoText: string;
  backgroundStyle: BackgroundStyle;
  menuCardStyle: CardStyle;
  buttonStyle: ButtonStyle;
  showHero: boolean;
  showStory: boolean;
  showPopular: boolean;
  showDietaryBadges: boolean;
}

export const DESIGN_PLAN_OPTIONS = {
  standard: {
    label: 'Standard',
    description: 'Curated templates, safe brand colors, typography, cards, buttons, visibility, logo, and cover image.',
  },
  premium: {
    label: 'Premium-ready',
    description: 'More distinctive art direction and stronger brand expression, prepared for future plan packaging.',
  },
} as const satisfies Record<DesignPlanTier, { label: string; description: string }>;

export const TEMPLATES: Template[] = [
  {
    id: 'bistro-classic',
    name: 'Bistro Classic',
    description: 'A composed dining-room look with warm surfaces and confident contrast.',
    bestFor: 'Neighbourhood restaurants',
    commercialAngle: 'Comfort, trust, and higher-ticket dining.',
    signature: 'Soft warmth, editorial headings, confident dark CTAs.',
    tier: 'standard',
    primary: '#1c1917',
    accent: '#b42318',
    background: 'warm',
    card: 'soft',
    button: 'solid',
    font: 'editorial',
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    description: 'Crisp whitespace, quiet borders, and a fast path from scan to order.',
    bestFor: 'Premium casual',
    commercialAngle: 'Speed, clarity, and confident everyday ordering.',
    signature: 'Clean grid, pill actions, cool blue accent.',
    tier: 'standard',
    primary: '#020617',
    accent: '#0369a1',
    background: 'clean',
    card: 'outlined',
    button: 'pill',
    font: 'modern',
  },
  {
    id: 'street-pop',
    name: 'Street Pop',
    description: 'Bold, energetic, and made for specials, combos, and quick decisions.',
    bestFor: 'Fast casual and takeaway',
    commercialAngle: 'Momentum, specials, and quick add-to-cart behavior.',
    signature: 'Patterned surface, rounded cards, punchy red accent.',
    tier: 'premium',
    primary: '#111827',
    accent: '#be123c',
    background: 'pattern',
    card: 'soft',
    button: 'solid',
    font: 'friendly',
  },
  {
    id: 'wine-room',
    name: 'Wine Room',
    description: 'Moody, spacious, and built for slower browsing and premium lists.',
    bestFor: 'Bars and tasting menus',
    commercialAngle: 'Atmosphere, discovery, and premium beverage sales.',
    signature: 'Photo-led backdrop, restrained buttons, editorial rhythm.',
    tier: 'premium',
    primary: '#1f1f1f',
    accent: '#854d0e',
    background: 'photo',
    card: 'editorial',
    button: 'outline',
    font: 'editorial',
  },
  {
    id: 'cafe-light',
    name: 'Cafe Light',
    description: 'Bright, relaxed, and friendly for daytime menus and repeat guests.',
    bestFor: 'Cafes and bakeries',
    commercialAngle: 'Warm repeat visits and easy daytime ordering.',
    signature: 'Warm canvas, friendly type, soft pill actions.',
    tier: 'standard',
    primary: '#365314',
    accent: '#a16207',
    background: 'warm',
    card: 'soft',
    button: 'pill',
    font: 'friendly',
  },
  {
    id: 'hotel-polished',
    name: 'Hotel Polished',
    description: 'Structured, calm, and polished for venues that need consistency.',
    bestFor: 'Hotels and groups',
    commercialAngle: 'Consistency, polish, and guest confidence across venues.',
    signature: 'Sharp hierarchy, editorial cards, deep hospitality green.',
    tier: 'premium',
    primary: '#020617',
    accent: '#065f46',
    background: 'clean',
    card: 'editorial',
    button: 'solid',
    font: 'modern',
  },
];

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  templateId: TEMPLATES[0].id,
  primaryColor: TEMPLATES[0].primary,
  accentColor: TEMPLATES[0].accent,
  fontStyle: TEMPLATES[0].font,
  coverImageUrl: '',
  logoUrl: '',
  logoText: 'Choise Demo Bistro',
  backgroundStyle: TEMPLATES[0].background,
  menuCardStyle: TEMPLATES[0].card,
  buttonStyle: TEMPLATES[0].button,
  showHero: true,
  showStory: true,
  showPopular: true,
  showDietaryBadges: true,
};

const FONT_OPTIONS: FontStyle[] = ['modern', 'editorial', 'friendly'];
const BACKGROUND_OPTIONS: BackgroundStyle[] = ['clean', 'warm', 'photo', 'pattern'];
const CARD_OPTIONS: CardStyle[] = ['soft', 'outlined', 'editorial'];
const BUTTON_OPTIONS: ButtonStyle[] = ['solid', 'outline', 'pill'];

function isHex(value: unknown): value is string {
  return typeof value === 'string' && /^#[0-9a-fA-F]{6}$/.test(value);
}

function safeText(value: unknown, fallback: string, maxLength: number) {
  if (typeof value !== 'string') return fallback;
  const trimmed = value.trim();
  if (!trimmed) return fallback;
  return trimmed.slice(0, maxLength);
}

function safeUrl(value: unknown) {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  if (
    /^data:image\/(png|jpeg|webp);base64,/i.test(trimmed) &&
    trimmed.length <= 700_000
  ) {
    return trimmed;
  }
  if (trimmed.startsWith('/') || trimmed.startsWith('https://')) {
    return trimmed.slice(0, 500);
  }
  return '';
}

function channel(hex: string, start: number) {
  return parseInt(hex.slice(start, start + 2), 16) / 255;
}

function linear(value: number) {
  return value <= 0.03928 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
}

export function contrastRatio(hexA: string, hexB: string) {
  const a = [linear(channel(hexA, 1)), linear(channel(hexA, 3)), linear(channel(hexA, 5))];
  const b = [linear(channel(hexB, 1)), linear(channel(hexB, 3)), linear(channel(hexB, 5))];
  const lumA = 0.2126 * a[0] + 0.7152 * a[1] + 0.0722 * a[2];
  const lumB = 0.2126 * b[0] + 0.7152 * b[1] + 0.0722 * b[2];
  const lighter = Math.max(lumA, lumB);
  const darker = Math.min(lumA, lumB);
  return (lighter + 0.05) / (darker + 0.05);
}

function ensureButtonColor(value: unknown, fallback: string) {
  const color = isHex(value) ? value : fallback;
  return contrastRatio(color, '#ffffff') >= 4.5 ? color : fallback;
}

function safeOption<T extends string>(value: unknown, options: readonly T[], fallback: T) {
  return typeof value === 'string' && options.includes(value as T)
    ? (value as T)
    : fallback;
}

export function sanitizeThemeSettings(input: unknown): ThemeSettings {
  const raw = typeof input === 'object' && input !== null
    ? (input as Partial<ThemeSettings>)
    : {};
  const template = TEMPLATES.find((item) => item.id === raw.templateId) ?? TEMPLATES[0];

  return {
    templateId: template.id,
    primaryColor: ensureButtonColor(raw.primaryColor, template.primary),
    accentColor: ensureButtonColor(raw.accentColor, template.accent),
    fontStyle: safeOption(raw.fontStyle, FONT_OPTIONS, template.font),
    coverImageUrl: safeUrl(raw.coverImageUrl),
    logoUrl: safeUrl(raw.logoUrl),
    logoText: safeText(raw.logoText, DEFAULT_THEME_SETTINGS.logoText, 60),
    backgroundStyle: safeOption(raw.backgroundStyle, BACKGROUND_OPTIONS, template.background),
    menuCardStyle: safeOption(raw.menuCardStyle, CARD_OPTIONS, template.card),
    buttonStyle: safeOption(raw.buttonStyle, BUTTON_OPTIONS, template.button),
    showHero: raw.showHero !== false,
    showStory: raw.showStory !== false,
    showPopular: raw.showPopular !== false,
    showDietaryBadges: raw.showDietaryBadges !== false,
  };
}

export function getThemeWarnings(settings: ThemeSettings) {
  const warnings: string[] = [];
  if (!isHex(settings.primaryColor)) warnings.push('Primary color must be a 6-digit hex value.');
  if (!isHex(settings.accentColor)) warnings.push('Accent color must be a 6-digit hex value.');
  if (isHex(settings.primaryColor) && contrastRatio(settings.primaryColor, '#ffffff') < 4.5) {
    warnings.push('Primary color is too light for white button text.');
  }
  if (isHex(settings.accentColor) && contrastRatio(settings.accentColor, '#ffffff') < 4.5) {
    warnings.push('Accent color is too light for labels.');
  }
  if (settings.logoUrl && !safeUrl(settings.logoUrl)) {
    warnings.push('Logo image must be https://, a local / path, or a small PNG/JPG/WebP upload.');
  }
  if (settings.coverImageUrl && !safeUrl(settings.coverImageUrl)) {
    warnings.push('Cover image must be https://, a local / path, or a small PNG/JPG/WebP upload.');
  }
  return warnings;
}
