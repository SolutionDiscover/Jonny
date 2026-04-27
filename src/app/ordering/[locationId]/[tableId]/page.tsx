'use client';

import { useParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState } from 'react';
import { DEFAULT_THEME_SETTINGS, sanitizeThemeSettings, type ThemeSettings } from '@/lib/theme';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  section?: string;
}

interface MenuResponseWithSession {
  items: MenuItem[];
  tableSessionId: string | null;
  guestSessionId?: string | null;
}

interface CartItem extends MenuItem {
  quantity: number;
}

function QuantityControl({ value, onMinus, onPlus }: { value: number; onMinus: () => void; onPlus: () => void }) {
  return (
    <div className="flex items-center gap-1">
      <button
        type="button"
        onClick={onMinus}
        className="flex h-8 w-8 items-center justify-center rounded-full border border-zinc-200 bg-white text-lg leading-none text-zinc-700 transition-all hover:bg-zinc-50 active:scale-95"
      >
        -
      </button>
      <span className="w-7 text-center text-sm font-semibold tabular-nums text-zinc-900">{value}</span>
      <button
        type="button"
        onClick={onPlus}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-primary)] text-lg leading-none text-white transition-all hover:opacity-90 active:scale-95"
      >
        +
      </button>
    </div>
  );
}

export default function OrderingPage() {
  const { locationId, tableId } = useParams<{ locationId: string; tableId: string }>();
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [successOrderId, setSuccessOrderId] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeSettings>(DEFAULT_THEME_SETTINGS);
  const [tableSessionId, setTableSessionId] = useState<string | null>(null);
  const [guestSessionId, setGuestSessionId] = useState<string | null>(null);
  const cartRef = useRef<HTMLDivElement>(null);

  const fetchMenu = useCallback(async () => {
    setLoading(true);
    try {
      const guestSessionStorageKey = `choise_guest_session:${locationId}:${tableId}`;
      const storedGuestSessionId = typeof window === 'undefined'
        ? null
        : window.localStorage.getItem(guestSessionStorageKey);
      const sessionQuery = storedGuestSessionId
        ? `&guestSessionId=${encodeURIComponent(storedGuestSessionId)}`
        : '';
      const [menuRes, themeRes] = await Promise.all([
        fetch(`/api/ordering/menu?locationId=${locationId}&tableId=${tableId}&includeSession=1${sessionQuery}`),
        fetch(`/api/ordering/theme?locationId=${locationId}`),
      ]);
      if (!menuRes.ok) throw new Error('Unable to load menu');
      const menuBody = (await menuRes.json()) as MenuItem[] | MenuResponseWithSession;
      if (Array.isArray(menuBody)) {
        setMenu(menuBody);
        setTableSessionId(null);
        setGuestSessionId(null);
      } else {
        if (!Array.isArray(menuBody.items)) throw new Error('Menu response is invalid');
        setMenu(menuBody.items);
        setTableSessionId(menuBody.tableSessionId);
        setGuestSessionId(menuBody.guestSessionId ?? null);
        if (menuBody.guestSessionId && typeof window !== 'undefined') {
          window.localStorage.setItem(guestSessionStorageKey, menuBody.guestSessionId);
        }
      }
      if (themeRes.ok) {
        const body = await themeRes.json();
        setTheme(sanitizeThemeSettings(body.settings));
      }
    } catch {
      setError('Unable to load menu. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [locationId, tableId]);

  useEffect(() => { if (locationId) fetchMenu(); }, [fetchMenu, locationId]);

  const addToCart = (item: MenuItem) => {
    setError('');
    setCart(prev => {
      const ex = prev.find(i => i.id === item.id);
      if (ex) return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const updateQty = (id: string, qty: number) => {
    setCart(prev => prev.map(i => i.id === id ? { ...i, quantity: qty } : i).filter(i => i.quantity > 0));
  };

  const getTotal = () => cart.reduce((s, i) => s + i.price * i.quantity, 0);
  const getTotalQty = () => cart.reduce((s, i) => s + i.quantity, 0);
  const cartQty = (id: string) => cart.find(i => i.id === id)?.quantity ?? 0;

  const submitOrder = async () => {
    if (!cart.length) { setError('Add at least one item.'); return; }
    setSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/ordering/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          locationId,
          tableId,
          tableSessionId,
          guestSessionId,
          items: cart.map(i => ({ itemId: i.id, quantity: i.quantity })),
          total: getTotal(),
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || 'Failed to place order');
      }
      const order = await res.json();
      setSuccessOrderId(order.id);
      setCart([]);
      setCartOpen(false);
    } catch (e) {
      setError((e as Error).message || 'Unable to submit order.');
    } finally {
      setSubmitting(false);
    }
  };

  const sections = menu.reduce<Record<string, MenuItem[]>>((acc, item) => {
    const sec = item.section ?? 'Menu';
    if (!acc[sec]) acc[sec] = [];
    acc[sec].push(item);
    return acc;
  }, {});
  const themedButtonClass = {
    solid: 'rounded-lg bg-[var(--brand-primary)] text-white hover:opacity-90',
    outline: 'rounded-lg border border-[var(--brand-primary)] bg-white text-[var(--brand-primary)] hover:bg-zinc-50',
    pill: 'rounded-full bg-[var(--brand-primary)] text-white hover:opacity-90',
  }[theme.buttonStyle];
  const themedCardClass = {
    soft: 'rounded-2xl border border-zinc-200/80 bg-white shadow-sm',
    outlined: 'rounded-xl border border-zinc-300 bg-white',
    editorial: 'border-b border-zinc-200 bg-white',
  }[theme.menuCardStyle];
  const themedFontClass = {
    modern: 'font-sans',
    editorial: 'font-serif',
    friendly: 'font-sans',
  }[theme.fontStyle];
  const themedBackgroundClass = {
    clean: 'bg-white',
    warm: 'bg-[#fbf7ef]',
    photo: 'bg-zinc-50',
    pattern: 'bg-[linear-gradient(135deg,#ffffff_0%,#ffffff_48%,#f4f4f5_48%,#f4f4f5_52%,#ffffff_52%)]',
  }[theme.backgroundStyle];
  const themeVars = {
    '--brand-primary': theme.primaryColor,
    '--brand-accent': theme.accentColor,
  } as React.CSSProperties;

  if (loading) {
    return (
      <div className={`flex min-h-screen items-center justify-center px-4 ${themedBackgroundClass} ${themedFontClass}`} style={themeVars}>
        <div className="w-full max-w-sm rounded-3xl border border-zinc-200/80 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-zinc-200 border-t-[var(--brand-primary)]" />
          <p className="text-sm font-semibold text-zinc-700">Preparing your menu...</p>
          <p className="mt-1 text-xs text-zinc-400">The table ordering experience is loading.</p>
        </div>
      </div>
    );
  }

  if (successOrderId) {
    return (
      <div className={`flex min-h-screen items-center justify-center px-4 ${themedBackgroundClass} ${themedFontClass}`} style={themeVars}>
        <div className="w-full max-w-md text-center">
          <div className="rounded-3xl border border-zinc-200/80 bg-white p-8 shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-zinc-50 ring-1 ring-zinc-100">
              <svg className="h-8 w-8 text-[var(--brand-primary)]" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">Order confirmed</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight text-zinc-900">Sent to the kitchen.</h2>
            <p className="mt-3 text-sm leading-relaxed text-zinc-500">
              Your order has been received and the team will keep things moving from here.
            </p>
            <p className="mt-4 font-mono text-xs text-zinc-400">
              Ref #{successOrderId.slice(-8).toUpperCase()}
            </p>
            <div className="mt-6 rounded-2xl bg-zinc-50 px-4 py-3 text-sm text-zinc-600 ring-1 ring-inset ring-zinc-100">
              <p className="font-medium text-zinc-700">What happens next?</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-400">Your server will confirm the order and let you know when it&apos;s ready. You can add more whenever you like.</p>
            </div>
            <button
              onClick={() => setSuccessOrderId('')}
              className={`mt-5 w-full py-3 text-sm font-semibold transition-colors ${themedButtonClass}`}
            >
              Order more
            </button>
          </div>
        </div>
      </div>
    );
  }

  const totalQty = getTotalQty();
  const total = getTotal();

  return (
    <div
      className={`min-h-screen pb-32 ${themedBackgroundClass} ${themedFontClass}`}
      style={themeVars}
    >
      <div className="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-4 px-4 py-3">
          <div className="flex min-w-0 items-center gap-3">
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--brand-primary)] bg-cover bg-center text-sm font-bold text-white shadow-sm"
              style={theme.logoUrl ? { backgroundImage: `url(${theme.logoUrl})` } : undefined}
            >
              {theme.logoUrl ? null : theme.logoText.slice(0, 1)}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">Table {typeof tableId === 'string' ? tableId.slice(-4).toUpperCase() : ''}</p>
              <h1 className="truncate text-lg font-semibold tracking-tight text-zinc-900">{theme.logoText}</h1>
            </div>
          </div>
          {totalQty > 0 ? (
            <button
              onClick={() => setCartOpen(true)}
              className={`hidden items-center gap-2 px-4 py-2 text-sm font-semibold transition sm:flex ${themedButtonClass}`}
            >
              <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-white text-xs font-bold text-zinc-900">
                {totalQty}
              </span>
              GBP {(total / 100).toFixed(2)}
            </button>
          ) : null}
        </div>
      </div>

      <div className="mx-auto max-w-2xl px-4 py-6">
        {theme.showHero ? (
          <div className="relative mb-6 overflow-hidden rounded-3xl bg-zinc-950 p-6 text-white shadow-sm ring-1 ring-white/10">
            {theme.coverImageUrl ? (
              <div
                aria-hidden
                className="absolute inset-0 bg-cover bg-center opacity-35"
                style={{ backgroundImage: `url(${theme.coverImageUrl})` }}
              />
            ) : (
              <div aria-hidden className="absolute inset-0 opacity-30" style={{ background: 'var(--brand-accent)' }} />
            )}
            <div className="relative">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">Digital menu</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">{theme.logoText}</h2>
              <p className="mt-2 text-sm leading-relaxed text-zinc-300">
              Browse at your pace, add what looks good, and send everything through when you are ready.
              </p>
            </div>
          </div>
        ) : null}

        {theme.showStory ? (
          <div className="mb-6 rounded-2xl border border-zinc-200/80 bg-white/85 p-4 text-sm leading-relaxed text-zinc-600 shadow-sm">
            A focused table menu designed around this venue, today&apos;s service, and easy ordering.
          </div>
        ) : null}

        <div className="space-y-8">
          {error ? (
            <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
              {error}
            </div>
          ) : null}

          {menu.length === 0 ? (
            <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-20 text-center shadow-sm">
              <p className="text-base font-semibold text-zinc-700">Menu unavailable</p>
              <p className="mt-1 text-sm text-zinc-400">Please ask a member of staff for assistance.</p>
            </div>
          ) : (
            Object.entries(sections).map(([sectionName, items]) => (
              <section key={sectionName}>
                <div className="mb-3 flex items-end justify-between px-1">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">Menu section</p>
                    <h2 className="mt-1 text-xl font-semibold tracking-tight text-zinc-900">{sectionName}</h2>
                  </div>
                  <p className="text-xs text-zinc-400">{items.length} items</p>
                </div>
                <div className="space-y-3">
                  {items.map((item) => {
                    const qty = cartQty(item.id);
                    return (
                      <div
                        key={item.id}
                        className={`premium-card-hover p-4 ${themedCardClass} ${qty > 0 ? 'ring-1 ring-[var(--brand-accent)]' : ''}`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h3 className="text-base font-semibold tracking-tight text-zinc-900">{item.name}</h3>
                              {qty > 0 ? (
                                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--brand-primary)] px-1.5 text-xs font-bold text-white">
                                  {qty}
                                </span>
                              ) : null}
                              {theme.showDietaryBadges ? (
                                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-semibold text-zinc-500">
                                  Available
                                </span>
                              ) : null}
                            </div>
                            {item.description ? (
                              <p className="mt-1 text-sm leading-relaxed text-zinc-500">{item.description}</p>
                            ) : null}
                            <p className="mt-3 text-sm font-semibold text-zinc-900 tabular-nums">GBP {(item.price / 100).toFixed(2)}</p>
                          </div>
                          <div className="shrink-0">
                            {qty === 0 ? (
                              <button
                                onClick={() => addToCart(item)}
                                className={`px-4 py-2 text-xs font-semibold transition-all active:scale-95 ${themedButtonClass}`}
                              >
                                Add
                              </button>
                            ) : (
                              <QuantityControl
                                value={qty}
                                onMinus={() => updateQty(item.id, qty - 1)}
                                onPlus={() => updateQty(item.id, qty + 1)}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            ))
          )}
        </div>
      </div>

      {totalQty > 0 ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-zinc-200/80 bg-white/90 p-4 shadow-[0_-20px_40px_-28px_rgba(24,24,27,0.45)] backdrop-blur-md">
          <div className="mx-auto max-w-2xl">
            <button
              onClick={() => setCartOpen(true)}
              className="flex w-full items-center justify-between rounded-2xl bg-zinc-900 px-5 py-4 text-white transition-colors hover:bg-zinc-800"
              style={{ background: theme.primaryColor }}
            >
              <div className="flex items-center gap-3">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-xs font-bold text-zinc-900">
                  {totalQty}
                </span>
                <span className="text-sm font-semibold">Review order</span>
              </div>
              <span className="text-sm font-bold tabular-nums">GBP {(total / 100).toFixed(2)}</span>
            </button>
          </div>
        </div>
      ) : null}

      {cartOpen ? (
        <div className="fixed inset-0 z-50 flex flex-col justify-end bg-zinc-950/50 backdrop-blur-sm" onClick={() => setCartOpen(false)}>
          <div
            ref={cartRef}
            className="max-h-[85vh] overflow-y-auto rounded-t-3xl bg-white shadow-2xl"
            onClick={e => e.stopPropagation()}
          >
            <div className="flex justify-center pb-1 pt-3">
              <div className="h-1 w-10 rounded-full bg-[var(--brand-accent)] opacity-60" />
            </div>

            <div className="flex items-center justify-between px-5 pb-3 pt-2">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">Checkout</p>
                <h2 className="mt-1 text-xl font-semibold tracking-tight text-zinc-900">Your order</h2>
              </div>
              <button onClick={() => setCartOpen(false)} className="rounded-full p-2 text-zinc-400 transition-colors hover:bg-zinc-100 hover:text-zinc-600">
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-2 px-5 pb-4">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-4 rounded-2xl border border-zinc-200/80 bg-white p-3 ring-1 ring-transparent">
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-zinc-900">{item.name}</p>
                    <p className="text-xs text-zinc-400 tabular-nums">GBP {(item.price / 100).toFixed(2)} each</p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <QuantityControl
                      value={item.quantity}
                      onMinus={() => updateQty(item.id, item.quantity - 1)}
                      onPlus={() => updateQty(item.id, item.quantity + 1)}
                    />
                    <p className="w-16 text-right text-sm font-semibold text-zinc-900 tabular-nums">
                      GBP {((item.price * item.quantity) / 100).toFixed(2)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="px-5 pb-2">
              <div
                className="flex items-center justify-between rounded-2xl bg-zinc-50 px-4 py-3"
                style={{ boxShadow: `inset 0 0 0 1px ${theme.accentColor}33` }}
              >
                <span className="text-sm font-semibold text-zinc-700">Total</span>
                <span className="text-lg font-semibold tracking-tight text-zinc-900 tabular-nums">GBP {(total / 100).toFixed(2)}</span>
              </div>
            </div>

            {error ? (
              <div className="mx-5 mb-3 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                {error}
              </div>
            ) : null}

            <div className="px-5 pb-8 pt-2">
              <button
                onClick={submitOrder}
                disabled={submitting}
                className="w-full rounded-2xl bg-zinc-900 py-4 text-base font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
                style={{ background: theme.primaryColor }}
              >
                {submitting ? 'Placing order...' : `Place order - GBP ${(total / 100).toFixed(2)}`}
              </button>
              <p className="mt-2 text-center text-xs text-zinc-400">
                Staff will confirm your order before the kitchen starts.
              </p>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
