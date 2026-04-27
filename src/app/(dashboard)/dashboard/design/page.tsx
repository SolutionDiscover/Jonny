'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  DESIGN_PLAN_OPTIONS,
  DEFAULT_THEME_SETTINGS,
  TEMPLATES,
  getThemeWarnings,
  sanitizeThemeSettings,
  type BackgroundStyle,
  type ButtonStyle,
  type CardStyle,
  type FontStyle,
  type Template,
  type ThemeSettings,
  type Viewport,
} from '@/lib/theme';

type PreviewMode = 'draft' | 'published';

interface ThemePayload {
  locationId: string;
  draftSettings: ThemeSettings;
  publishedSettings: ThemeSettings | null;
  publishedAt: string | null;
}

const MENU_ITEMS = [
  {
    name: 'Charred hispi cabbage',
    description: 'Miso butter, crispy shallots, lime.',
    price: 'GBP 9.50',
    badge: 'Popular',
  },
  {
    name: 'Day boat fish',
    description: 'Brown butter potatoes, greens, lemon.',
    price: 'GBP 24.50',
    badge: 'Chef pick',
  },
  {
    name: 'Chocolate tart',
    description: 'Creme fraiche and sea salt.',
    price: 'GBP 8.00',
    badge: 'Vegetarian',
  },
];

export default function DesignPage() {
  const [settings, setSettings] = useState<ThemeSettings>(DEFAULT_THEME_SETTINGS);
  const [publishedSettings, setPublishedSettings] = useState<ThemeSettings | null>(null);
  const [lastSavedDraft, setLastSavedDraft] = useState<ThemeSettings>(DEFAULT_THEME_SETTINGS);
  const [locationId, setLocationId] = useState('');
  const [publishedAt, setPublishedAt] = useState<string | null>(null);
  const [viewport, setViewport] = useState<Viewport>('mobile');
  const [previewMode, setPreviewMode] = useState<PreviewMode>('draft');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [publishing, setPublishing] = useState(false);
  const [confirmPublishOpen, setConfirmPublishOpen] = useState(false);
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);

  const selectedTemplate = useMemo(
    () => TEMPLATES.find((template) => template.id === settings.templateId) ?? TEMPLATES[0],
    [settings.templateId]
  );
  const warnings = useMemo(() => getThemeWarnings(settings), [settings]);
  const hasBlockingWarnings = warnings.length > 0;
  const hasUnsavedChanges = JSON.stringify(settings) !== JSON.stringify(lastSavedDraft);
  const previewSettings = previewMode === 'published' && publishedSettings
    ? publishedSettings
    : settings;

  const loadTheme = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/design-theme');
      if (!res.ok) throw new Error('Theme settings could not be loaded.');
      const payload = (await res.json()) as ThemePayload;
      setLocationId(payload.locationId);
      const nextDraft = sanitizeThemeSettings(payload.draftSettings);
      setSettings(nextDraft);
      setLastSavedDraft(nextDraft);
      setPublishedSettings(payload.publishedSettings ? sanitizeThemeSettings(payload.publishedSettings) : null);
      setPublishedAt(payload.publishedAt);
    } catch (error) {
      setMessage({ text: (error as Error).message, ok: false });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTheme();
  }, [loadTheme]);

  function applyTemplate(template: Template) {
    setSettings((current) => ({
      ...current,
      templateId: template.id,
      primaryColor: template.primary,
      accentColor: template.accent,
      backgroundStyle: template.background,
      menuCardStyle: template.card,
      buttonStyle: template.button,
      fontStyle: template.font,
    }));
    setPreviewMode('draft');
    setMessage(null);
  }

  function updateSetting<Key extends keyof ThemeSettings>(
    key: Key,
    value: ThemeSettings[Key]
  ) {
    setSettings((current) => ({ ...current, [key]: value }));
    setPreviewMode('draft');
    setMessage(null);
  }

  async function saveDraft() {
    if (hasBlockingWarnings) return;
    setSaving(true);
    setMessage(null);
    try {
      const res = await fetch('/api/design-theme', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locationId, draftSettings: settings }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || 'Draft could not be saved.');
      }
      const payload = (await res.json()) as ThemePayload;
      const nextDraft = sanitizeThemeSettings(payload.draftSettings);
      setSettings(nextDraft);
      setLastSavedDraft(nextDraft);
      setMessage({ text: 'Draft saved.', ok: true });
    } catch (error) {
      setMessage({ text: (error as Error).message, ok: false });
    } finally {
      setSaving(false);
    }
  }

  async function publishTheme() {
    if (hasBlockingWarnings) return;
    setPublishing(true);
    setMessage(null);
    try {
      const res = await fetch('/api/design-theme', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ locationId, draftSettings: settings }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || 'Theme could not be published.');
      }
      const payload = (await res.json()) as ThemePayload;
      const nextPublished = sanitizeThemeSettings(payload.publishedSettings ?? settings);
      const nextDraft = sanitizeThemeSettings(payload.draftSettings);
      setSettings(nextDraft);
      setLastSavedDraft(nextDraft);
      setPublishedSettings(nextPublished);
      setPublishedAt(payload.publishedAt);
      setPreviewMode('published');
      setMessage({ text: 'Theme published to the public menu.', ok: true });
    } catch (error) {
      setMessage({ text: (error as Error).message, ok: false });
    } finally {
      setPublishing(false);
    }
  }

  function resetToTemplate() {
    applyTemplate(selectedTemplate);
  }

  function revertToPublished() {
    if (!publishedSettings) return;
    setSettings(publishedSettings);
    setPreviewMode('published');
    setMessage({ text: 'Draft reverted to the published theme. Save draft to keep this rollback.', ok: true });
  }

  function handleImageUpload(key: 'logoUrl' | 'coverImageUrl', file: File | null) {
    if (!file) return;
    const allowedTypes = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowedTypes.includes(file.type)) {
      setMessage({ text: 'Use a PNG, JPG, or WebP image.', ok: false });
      return;
    }
    if (file.size > 500_000) {
      setMessage({ text: 'Keep uploads under 500KB for fast guest menus.', ok: false });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateSetting(key, reader.result);
        setMessage({ text: 'Image added to the draft. Save or publish when ready.', ok: true });
      }
    };
    reader.readAsDataURL(file);
  }

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-32 rounded-3xl bg-zinc-200" />
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_30rem]">
          <div className="space-y-6">
            <div className="h-72 rounded-2xl bg-zinc-200" />
            <div className="h-64 rounded-2xl bg-zinc-200" />
          </div>
          <div className="h-[40rem] rounded-2xl bg-zinc-200" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="mesh-light relative overflow-hidden rounded-3xl p-6 shadow-sm ring-1 ring-zinc-200/80 sm:p-8">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-zinc-900 via-rose-500/80 to-emerald-500/80"
        />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Guest experience design
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
              Make every QR menu feel branded
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-500">
              Choose a curated look, tune the brand details, and publish a polished guest ordering experience without drifting into a messy website builder.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {['Draft-safe publishing', 'Curated restaurant templates', 'Mobile-first guest preview'].map((item) => (
                <span key={item} className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-zinc-600 ring-1 ring-zinc-200/80">
                  {item}
                </span>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={saveDraft}
              disabled={saving || hasBlockingWarnings}
              className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save draft'}
            </button>
            <button
              type="button"
              onClick={() => setPreviewMode('draft')}
              className="inline-flex items-center justify-center rounded-full border border-zinc-200 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50"
            >
              Preview draft
            </button>
            <button
              type="button"
              onClick={() => setConfirmPublishOpen(true)}
              disabled={publishing || hasBlockingWarnings}
              className="inline-flex items-center justify-center rounded-full bg-zinc-900 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {publishing ? 'Publishing...' : 'Publish to menu'}
            </button>
          </div>
        </div>
      </div>

      {message ? (
        <div className={`rounded-xl border px-4 py-3 text-sm ${message.ok ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
          {message.text}
        </div>
      ) : null}

      <div className="flex flex-col gap-3 rounded-2xl border border-zinc-200/80 bg-white px-4 py-3 text-sm shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${hasUnsavedChanges ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
            {hasUnsavedChanges ? 'Unsaved changes' : 'Draft saved'}
          </span>
          <span className={`rounded-full px-3 py-1 text-xs font-semibold ${previewMode === 'draft' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600'}`}>
            Previewing {previewMode === 'draft' ? 'draft' : 'published'}
          </span>
          <span className="rounded-full bg-zinc-100 px-3 py-1 text-xs font-semibold text-zinc-600">
            {DESIGN_PLAN_OPTIONS[selectedTemplate.tier].label}
          </span>
          <span className="text-xs text-zinc-500">
            {publishedAt ? `Last published ${new Date(publishedAt).toLocaleString('en-GB')}` : 'Not published yet'}
          </span>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={resetToTemplate}
            className="rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
          >
            Reset to template
          </button>
          <button
            type="button"
            onClick={revertToPublished}
            disabled={!publishedSettings}
            className="rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Revert to published
          </button>
        </div>
      </div>

      {warnings.length > 0 ? (
        <div className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
          {warnings.join(' ')}
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_30rem]">
        <div className="space-y-6">
          <section className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Templates
                </p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-zinc-900">
                  Pick a commercial look, then keep it controlled
                </h2>
              </div>
              <span className="hidden rounded-full bg-zinc-100 px-3 py-1 text-xs font-medium text-zinc-500 sm:inline-flex">
                {selectedTemplate.bestFor} - {DESIGN_PLAN_OPTIONS[selectedTemplate.tier].label}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {TEMPLATES.map((template) => {
                const active = template.id === settings.templateId;
                return (
                  <button
                    key={template.id}
                    type="button"
                    onClick={() => applyTemplate(template)}
                    className={[
                      'rounded-2xl border p-4 text-left transition-colors',
                      active
                        ? 'border-zinc-900 bg-zinc-50 ring-1 ring-zinc-900'
                        : 'border-zinc-200 bg-white hover:border-zinc-300 hover:bg-zinc-50',
                    ].join(' ')}
                  >
                    <div className="mb-4 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50">
                      <div
                        className="h-16 p-3"
                        style={{
                          background:
                            template.background === 'pattern'
                              ? `linear-gradient(135deg, #ffffff 0%, #ffffff 48%, ${template.accent}22 48%, ${template.accent}22 54%, #ffffff 54%)`
                              : template.background === 'photo'
                                ? `linear-gradient(135deg, ${template.primary}, ${template.accent})`
                                : `linear-gradient(135deg, #ffffff, ${template.accent}1f)`,
                        }}
                      >
                        <div className="flex items-center justify-between">
                          <span className="h-5 w-16 rounded-full bg-white/85 ring-1 ring-black/5" />
                          <span className="h-5 w-5 rounded-full" style={{ background: template.primary }} />
                        </div>
                        <div className="mt-3 flex gap-2">
                          <span className="h-2 w-20 rounded-full bg-white/90" />
                          <span className="h-2 w-10 rounded-full" style={{ background: template.accent }} />
                        </div>
                      </div>
                      <div className="flex items-center justify-between gap-3 bg-white px-3 py-2">
                        <div className="flex gap-1.5">
                          <span className="h-3 w-3 rounded-full" style={{ background: template.primary }} />
                          <span className="h-3 w-3 rounded-full" style={{ background: template.accent }} />
                          <span className="h-3 w-6 rounded-full bg-zinc-100 ring-1 ring-zinc-200" />
                        </div>
                        <span className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${template.tier === 'premium' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-500'}`}>
                          {DESIGN_PLAN_OPTIONS[template.tier].label}
                        </span>
                      </div>
                    </div>
                    <p className="text-sm font-semibold text-zinc-900">{template.name}</p>
                    <p className="mt-1 text-sm leading-relaxed text-zinc-500">{template.description}</p>
                    <p className="mt-3 text-xs font-medium leading-relaxed text-zinc-600">{template.signature}</p>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-400">{template.commercialAngle}</p>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                {DESIGN_PLAN_OPTIONS.standard.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {DESIGN_PLAN_OPTIONS.standard.description}
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                {DESIGN_PLAN_OPTIONS.premium.label}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-500">
                {DESIGN_PLAN_OPTIONS.premium.description}
              </p>
            </div>
          </section>

          <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Panel title="Brand" eyebrow="Identity">
              <TextField
                label="Logo text"
                value={settings.logoText}
                onChange={(value) => updateSetting('logoText', value)}
              />
              <TextField
                label="Logo image URL"
                value={settings.logoUrl}
                placeholder="https://... or /logo.png"
                onChange={(value) => updateSetting('logoUrl', value)}
              />
              <FileField
                label="Upload logo"
                help="Square PNG/JPG/WebP under 500KB."
                onChange={(file) => handleImageUpload('logoUrl', file)}
              />
              <TextField
                label="Cover image URL"
                value={settings.coverImageUrl}
                placeholder="https://... or /cover.jpg"
                onChange={(value) => updateSetting('coverImageUrl', value)}
              />
              <FileField
                label="Upload cover"
                help="Landscape PNG/JPG/WebP under 500KB."
                onChange={(file) => handleImageUpload('coverImageUrl', file)}
              />
              <div className="grid grid-cols-2 gap-3">
                <ColorField
                  label="Primary"
                  value={settings.primaryColor}
                  onChange={(value) => updateSetting('primaryColor', value)}
                />
                <ColorField
                  label="Accent"
                  value={settings.accentColor}
                  onChange={(value) => updateSetting('accentColor', value)}
                />
              </div>
              <p className="text-xs leading-relaxed text-zinc-400">
                Keep images lightweight so the guest menu still feels instant at the table.
              </p>
            </Panel>

            <Panel title="Style Rules" eyebrow="Controlled design">
              <SelectField
                label="Typography"
                value={settings.fontStyle}
                options={[
                  ['modern', 'Modern'],
                  ['editorial', 'Editorial'],
                  ['friendly', 'Friendly'],
                ]}
                onChange={(value) => updateSetting('fontStyle', value as FontStyle)}
              />
              <SelectField
                label="Background"
                value={settings.backgroundStyle}
                options={[
                  ['clean', 'Clean'],
                  ['warm', 'Warm'],
                  ['photo', 'Photo-led'],
                  ['pattern', 'Subtle pattern'],
                ]}
                onChange={(value) => updateSetting('backgroundStyle', value as BackgroundStyle)}
              />
              <SelectField
                label="Menu cards"
                value={settings.menuCardStyle}
                options={[
                  ['soft', 'Soft cards'],
                  ['outlined', 'Outlined'],
                  ['editorial', 'Editorial list'],
                ]}
                onChange={(value) => updateSetting('menuCardStyle', value as CardStyle)}
              />
              <SelectField
                label="Buttons"
                value={settings.buttonStyle}
                options={[
                  ['solid', 'Solid'],
                  ['outline', 'Outline'],
                  ['pill', 'Pill'],
                ]}
                onChange={(value) => updateSetting('buttonStyle', value as ButtonStyle)}
              />
            </Panel>
          </section>

          <Panel title="Section Visibility" eyebrow="Page content">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <Toggle label="Hero section" checked={settings.showHero} onChange={(value) => updateSetting('showHero', value)} />
              <Toggle label="Restaurant story" checked={settings.showStory} onChange={(value) => updateSetting('showStory', value)} />
              <Toggle label="Popular dishes" checked={settings.showPopular} onChange={(value) => updateSetting('showPopular', value)} />
              <Toggle label="Dietary badges" checked={settings.showDietaryBadges} onChange={(value) => updateSetting('showDietaryBadges', value)} />
            </div>
          </Panel>
        </div>

        <aside className="xl:sticky xl:top-20 xl:self-start">
          <div className="rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Guest preview
                </p>
                <p className="mt-1 text-sm font-semibold text-zinc-900">
                  {previewMode === 'published' ? 'Published guest menu' : 'Draft guest menu'}
                </p>
              </div>
              <div className="rounded-full bg-zinc-100 p-1">
                {(['mobile', 'desktop'] as const).map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setViewport(mode)}
                    className={[
                      'rounded-full px-3 py-1 text-xs font-semibold transition-colors',
                      viewport === mode ? 'bg-white text-zinc-900 shadow-sm' : 'text-zinc-500',
                    ].join(' ')}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="mb-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setPreviewMode('draft')}
                className={[
                  'rounded-full px-3 py-2 text-xs font-semibold transition-colors',
                  previewMode === 'draft' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600',
                ].join(' ')}
              >
                Draft
                {hasUnsavedChanges && previewMode === 'draft' ? ' *' : ''}
              </button>
              <button
                type="button"
                onClick={() => setPreviewMode('published')}
                disabled={!publishedSettings}
                className={[
                  'rounded-full px-3 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50',
                  previewMode === 'published' ? 'bg-zinc-900 text-white' : 'bg-zinc-100 text-zinc-600',
                ].join(' ')}
              >
                Published
              </button>
            </div>

            <div className="overflow-hidden rounded-2xl bg-zinc-100 p-3">
              <div
                className={[
                  'mx-auto overflow-hidden rounded-[1.5rem] bg-white shadow-sm ring-1 ring-zinc-200 transition-all',
                  viewport === 'mobile' ? 'max-w-[22rem]' : 'max-w-full',
                ].join(' ')}
                style={{
                  '--brand-primary': previewSettings.primaryColor,
                  '--brand-accent': previewSettings.accentColor,
                } as React.CSSProperties}
              >
                <MenuPreview settings={previewSettings} viewport={viewport} />
              </div>
            </div>

            <div className="mt-4 rounded-xl bg-zinc-50 p-3 text-xs leading-relaxed text-zinc-500 ring-1 ring-inset ring-zinc-100">
              This preview mirrors the branded QR ordering flow. Drafts stay private until you publish.
            </div>
          </div>
        </aside>
      </div>

      {confirmPublishOpen ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 px-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Publish theme
            </p>
            <h2 className="mt-2 text-xl font-semibold tracking-tight text-zinc-900">
              Publish this guest experience?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              The published theme becomes the live look for the QR ordering page. You can keep editing a new draft afterward.
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setConfirmPublishOpen(false)}
                className="rounded-full border border-zinc-200 px-4 py-2 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
              >
                Keep editing
              </button>
              <button
                type="button"
                onClick={async () => {
                  setConfirmPublishOpen(false);
                  await publishTheme();
                }}
                className="rounded-full bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
              >
                Publish now
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function Panel({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm">
      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
        {eyebrow}
      </p>
      <h2 className="mt-1 text-lg font-semibold tracking-tight text-zinc-900">
        {title}
      </h2>
      <div className="mt-5 space-y-4">{children}</div>
    </section>
  );
}

function TextField({
  label,
  value,
  placeholder,
  onChange,
}: {
  label: string;
  value: string;
  placeholder?: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-zinc-500">{label}</span>
      <input
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 min-h-10 w-full rounded-lg border border-zinc-300 px-3 text-sm outline-none transition focus:border-zinc-900"
      />
    </label>
  );
}

function FileField({
  label,
  help,
  onChange,
}: {
  label: string;
  help: string;
  onChange: (file: File | null) => void;
}) {
  return (
    <label className="block rounded-xl border border-dashed border-zinc-300 bg-zinc-50 px-3 py-3">
      <span className="text-xs font-semibold text-zinc-600">{label}</span>
      <input
        type="file"
        accept="image/png,image/jpeg,image/webp"
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        className="mt-2 block w-full text-xs text-zinc-500 file:mr-3 file:rounded-full file:border-0 file:bg-zinc-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white"
      />
      <span className="mt-2 block text-xs leading-relaxed text-zinc-400">{help}</span>
    </label>
  );
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-zinc-500">{label}</span>
      <div className="mt-1 flex min-h-10 items-center gap-2 rounded-lg border border-zinc-300 px-2">
        <input
          type="color"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="h-7 w-8 rounded border-0 bg-transparent p-0"
        />
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="min-w-0 flex-1 text-sm outline-none"
        />
      </div>
    </label>
  );
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: Array<[string, string]>;
  onChange: (value: string) => void;
}) {
  return (
    <label className="block">
      <span className="text-xs font-medium text-zinc-500">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-1 min-h-10 w-full rounded-lg border border-zinc-300 bg-white px-3 text-sm outline-none transition focus:border-zinc-900"
      >
        {options.map(([optionValue, optionLabel]) => (
          <option key={optionValue} value={optionValue}>
            {optionLabel}
          </option>
        ))}
      </select>
    </label>
  );
}

function Toggle({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3">
      <span className="text-sm font-medium text-zinc-700">{label}</span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 rounded border-zinc-300 text-zinc-900"
      />
    </label>
  );
}

function MenuPreview({
  settings,
  viewport,
}: {
  settings: ThemeSettings;
  viewport: Viewport;
}) {
  const backgroundClass = {
    clean: 'bg-white',
    warm: 'bg-[#fbf7ef]',
    photo: 'bg-zinc-950 text-white',
    pattern: 'bg-[linear-gradient(135deg,#ffffff_0%,#ffffff_48%,#f4f4f5_48%,#f4f4f5_52%,#ffffff_52%)]',
  }[settings.backgroundStyle];

  const fontClass = {
    modern: 'font-sans',
    editorial: 'font-serif',
    friendly: 'font-sans',
  }[settings.fontStyle];

  const cardClass = {
    soft: 'rounded-2xl border border-black/5 bg-white/90 shadow-sm',
    outlined: 'rounded-xl border border-zinc-300 bg-white',
    editorial: 'border-b border-zinc-200 bg-transparent',
  }[settings.menuCardStyle];

  const buttonClass = {
    solid: 'rounded-lg bg-[var(--brand-primary)] text-white',
    outline: 'rounded-lg border border-[var(--brand-primary)] text-[var(--brand-primary)]',
    pill: 'rounded-full bg-[var(--brand-primary)] text-white',
  }[settings.buttonStyle];

  return (
    <div className={[backgroundClass, fontClass, 'min-h-[34rem]'].join(' ')}>
      {settings.showHero ? (
        <div className="relative overflow-hidden p-5">
          {settings.coverImageUrl ? (
            <div
              aria-hidden
              className="absolute inset-0 bg-cover bg-center opacity-35"
              style={{ backgroundImage: `url(${settings.coverImageUrl})` }}
            />
          ) : (
            <div className="absolute inset-0 opacity-20" style={{ background: 'var(--brand-accent)' }} />
          )}
          <div className="relative">
            <div className="mb-10 flex items-center justify-between gap-3">
              <div
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white bg-cover bg-center text-sm font-bold text-zinc-900 shadow-sm"
                style={settings.logoUrl ? { backgroundImage: `url(${settings.logoUrl})` } : undefined}
              >
                {settings.logoUrl ? null : settings.logoText.slice(0, 1)}
              </div>
              <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-zinc-800">
                Open today
              </span>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-70">
              Digital menu
            </p>
            <h3 className="mt-2 max-w-sm text-3xl font-semibold tracking-tight">
              {settings.logoText}
            </h3>
            <p className="mt-2 max-w-xs text-sm leading-relaxed opacity-70">
              Seasonal plates, fast table ordering, and a menu that feels unmistakably yours.
            </p>
            <button className={`mt-5 px-4 py-2 text-sm font-semibold ${buttonClass}`}>
              Start order
            </button>
          </div>
        </div>
      ) : null}

      <div className={viewport === 'desktop' ? 'grid grid-cols-[0.75fr_1.25fr] gap-4 p-5' : 'space-y-5 p-5'}>
        {settings.showStory ? (
          <div className="rounded-2xl bg-white/75 p-4 text-zinc-900 ring-1 ring-black/5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
              Our kitchen
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Built for fresh service, clear choices, and easy ordering from every table.
            </p>
          </div>
        ) : null}

        <div>
          <div className="mb-3 flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] opacity-60">
                Menu
              </p>
              <h4 className="mt-1 text-xl font-semibold tracking-tight">Dinner</h4>
            </div>
            {settings.showPopular ? (
              <span className="rounded-full bg-[var(--brand-accent)] px-3 py-1 text-xs font-semibold text-white">
                Popular
              </span>
            ) : null}
          </div>

          <div className="space-y-3">
            {MENU_ITEMS.map((item) => (
              <div key={item.name} className={`${cardClass} p-4 text-zinc-900`}>
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-sm font-semibold">{item.name}</p>
                      {settings.showDietaryBadges ? (
                        <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-500">
                          {item.badge}
                        </span>
                      ) : null}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-zinc-500">{item.description}</p>
                  </div>
                  <p className="shrink-0 text-sm font-semibold">{item.price}</p>
                </div>
                <button className={`mt-3 px-3 py-1.5 text-xs font-semibold ${buttonClass}`}>
                  Add
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
