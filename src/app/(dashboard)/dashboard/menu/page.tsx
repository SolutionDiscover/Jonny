'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';

interface MenuItem {
  id: string;
  name: string;
  price: number;
  description?: string;
  available?: boolean;
}

interface MenuSection {
  id: string;
  name: string;
  items: MenuItem[];
}

interface Menu {
  id: string;
  name: string;
  sections: MenuSection[];
}

export default function MenuPage() {
  const [menus, setMenus] = useState<Menu[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [newMenuName, setNewMenuName] = useState('');
  const [message, setMessage] = useState<{ text: string; ok: boolean } | null>(null);

  const fetchMenus = useCallback(async () => {
    setLoading(true);
    fetch('/api/menus')
      .then(r => r.ok ? r.json() : [])
      .then(setMenus)
      .catch(() => setMessage({ text: 'Menu data could not be loaded.', ok: false }))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    fetchMenus();
  }, [fetchMenus]);

  const createMenu = async (e: FormEvent) => {
    e.preventDefault();
    const name = newMenuName.trim();
    if (!name) return;

    setCreating(true);
    setMessage(null);

    try {
      const res = await fetch('/api/menus', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name }),
      });

      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body?.error || 'Menu could not be created.');
      }

      setNewMenuName('');
      setMessage({ text: 'Menu created. Add sections and items in the next product pass.', ok: true });
      await fetchMenus();
    } catch (error) {
      setMessage({ text: (error as Error).message, ok: false });
    } finally {
      setCreating(false);
    }
  };

  const createMenuForm = (
    <form onSubmit={createMenu} className="flex w-full flex-col gap-2 sm:w-auto sm:min-w-80 sm:flex-row">
      <input
        value={newMenuName}
        onChange={(e) => setNewMenuName(e.target.value)}
        placeholder="Menu name"
        className="min-h-10 rounded-lg border border-zinc-300 px-3 text-sm outline-none transition focus:border-zinc-900"
      />
      <button
        type="submit"
        disabled={creating || !newMenuName.trim()}
        className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {creating ? 'Creating...' : 'Add menu'}
      </button>
    </form>
  );

  if (loading) {
    return (
      <div className="space-y-4 animate-pulse">
        <div className="h-8 w-48 bg-zinc-200 rounded" />
        {[0,1].map(i => <div key={i} className="h-40 bg-zinc-200 rounded-xl" />)}
      </div>
    );
  }

  if (menus.length === 0) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Menu</h1>
            <p className="mt-1 text-sm text-zinc-500">Manage your menu items and sections</p>
          </div>
          {createMenuForm}
        </div>

        {message ? (
          <div className={`rounded-xl border px-4 py-3 text-sm ${message.ok ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
            {message.text}
          </div>
        ) : null}

        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-zinc-200 bg-white py-20 text-center">
          <div className="h-14 w-14 rounded-full bg-zinc-100 flex items-center justify-center mb-4">
            <svg className="h-7 w-7 text-zinc-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25H12" />
            </svg>
          </div>
          <p className="text-base font-semibold text-zinc-700">No menu yet</p>
          <p className="mt-1.5 text-sm text-zinc-400 max-w-xs">Create your first menu to start taking orders. Add sections and items to build your offering.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Menu</h1>
          <p className="mt-1 text-sm text-zinc-500">{menus.length} menu{menus.length !== 1 ? 's' : ''}</p>
        </div>
        {createMenuForm}
      </div>

      {message ? (
        <div className={`rounded-xl border px-4 py-3 text-sm ${message.ok ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-rose-200 bg-rose-50 text-rose-700'}`}>
          {message.text}
        </div>
      ) : null}

      {menus.map((menu) => {
        const totalItems = menu.sections.reduce((s, sec) => s + sec.items.length, 0);
        return (
          <div key={menu.id} className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
            {/* Menu header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-100">
              <div>
                <h2 className="text-base font-semibold text-zinc-900">{menu.name}</h2>
                <p className="text-xs text-zinc-400 mt-0.5">{menu.sections.length} section{menu.sections.length !== 1 ? 's' : ''} · {totalItems} item{totalItems !== 1 ? 's' : ''}</p>
              </div>
              <span className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs font-medium text-zinc-500">
                Live
              </span>
            </div>

            {/* Sections */}
            <div className="divide-y divide-zinc-50">
              {menu.sections.map((section) => (
                <div key={section.id} className="px-6 py-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">{section.name}</h3>
                    <span className="text-xs text-zinc-400">{section.items.length} item{section.items.length !== 1 ? 's' : ''}</span>
                  </div>
                  <div className="space-y-2">
                    {section.items.length === 0 ? (
                      <p className="text-sm text-zinc-400 italic">No items in this section</p>
                    ) : (
                      section.items.map((item) => (
                        <div key={item.id} className="flex items-center justify-between rounded-lg bg-zinc-50 px-4 py-3 hover:bg-zinc-100 transition-colors group">
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-zinc-900">{item.name}</p>
                            {item.description && (
                              <p className="text-xs text-zinc-400 mt-0.5 truncate max-w-xs">{item.description}</p>
                            )}
                          </div>
                          <div className="flex items-center gap-3 shrink-0">
                            <span className="text-sm font-semibold text-zinc-900 tabular-nums">£{(item.price / 100).toFixed(2)}</span>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="px-6 py-3 border-t border-zinc-100 bg-zinc-50">
              <p className="text-xs text-zinc-400">
                Item and section editing is intentionally hidden until the full editor API is wired.
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
