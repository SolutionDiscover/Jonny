'use client';

import { useEffect, useMemo, useState } from 'react';

interface OrderItem {
  id: string;
  quantity: number;
  menuItem?: { name: string; price: number };
}

interface Order {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  tableId?: string;
  tableNumber?: number | null;
  items?: OrderItem[];
}

const STATUS_FLOW = ['PENDING', 'CONFIRMED', 'PREPARING', 'READY', 'COMPLETED'] as const;
type Status = typeof STATUS_FLOW[number];

const STATUS_META: Record<Status, { label: string; badge: string; dot: string; next?: Status; nextLabel?: string }> = {
  PENDING: { label: 'Pending', badge: 'bg-amber-50 text-amber-700 ring-amber-200', dot: 'bg-amber-400', next: 'CONFIRMED', nextLabel: 'Confirm' },
  CONFIRMED: { label: 'Confirmed', badge: 'bg-sky-50 text-sky-700 ring-sky-200', dot: 'bg-sky-400', next: 'PREPARING', nextLabel: 'Start prep' },
  PREPARING: { label: 'Preparing', badge: 'bg-rose-50 text-rose-700 ring-rose-200', dot: 'bg-rose-400', next: 'READY', nextLabel: 'Mark ready' },
  READY: { label: 'Ready', badge: 'bg-emerald-50 text-emerald-700 ring-emerald-200', dot: 'bg-emerald-400', next: 'COMPLETED', nextLabel: 'Complete' },
  COMPLETED: { label: 'Completed', badge: 'bg-zinc-100 text-zinc-600 ring-zinc-200', dot: 'bg-zinc-400' },
};

const FILTERS = ['All', ...STATUS_FLOW] as const;

function StatusBadge({ status }: { status: string }) {
  const meta = STATUS_META[status as Status];
  if (!meta) return <span className="text-xs text-zinc-400">{status}</span>;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${meta.badge}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${meta.dot}`} />
      {meta.label}
    </span>
  );
}

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<string>('All');
  const [updating, setUpdating] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      if (res.ok) setOrders(await res.json());
    } catch { /* silent */ }
    finally { setLoading(false); }
  };

  const updateStatus = async (orderId: string, newStatus: string) => {
    setUpdating(orderId);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
      }
    } catch { /* silent */ }
    finally { setUpdating(null); }
  };

  const counts = useMemo(() => {
    return STATUS_FLOW.reduce<Record<Status, number>>((acc, status) => {
      acc[status] = orders.filter(o => o.status === status).length;
      return acc;
    }, { PENDING: 0, CONFIRMED: 0, PREPARING: 0, READY: 0, COMPLETED: 0 });
  }, [orders]);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-32 rounded-3xl bg-zinc-200" />
        <div className="h-12 rounded-2xl bg-zinc-200" />
        {[0, 1, 2].map(i => <div key={i} className="h-32 rounded-2xl bg-zinc-200" />)}
      </div>
    );
  }

  const filtered = filter === 'All' ? orders : orders.filter(o => o.status === filter);
  const pendingCount = counts.PENDING;

  return (
    <div className="space-y-6">
      <div className="mesh-light relative overflow-hidden rounded-3xl p-6 shadow-sm ring-1 ring-zinc-200/80 sm:p-8">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-zinc-900 via-indigo-500/80 to-emerald-500/80"
        />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Kitchen queue
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
              Orders
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              {orders.length} total orders
              {pendingCount > 0 ? (
                <span className="ml-2 inline-flex items-center rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                  {pendingCount} pending
                </span>
              ) : null}
            </p>
          </div>
          <button onClick={fetchOrders} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-4 py-2.5 text-sm font-semibold text-zinc-700 shadow-sm transition-colors hover:bg-zinc-50 sm:w-auto">
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.75} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99" />
            </svg>
            Refresh
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-zinc-200/80 bg-white p-2 shadow-sm">
        <div className="flex min-w-max gap-1">
          {FILTERS.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors ${
                filter === f ? 'bg-zinc-900 text-white shadow-sm' : 'text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900'
              }`}
            >
              {f === 'All' ? 'All' : STATUS_META[f as Status]?.label ?? f}
              {f !== 'All' && counts[f as Status] > 0 ? (
                <span className="ml-1.5 text-xs opacity-70">{counts[f as Status]}</span>
              ) : null}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white py-16 text-center shadow-sm">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100">
            <svg className="h-6 w-6 text-zinc-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
            </svg>
          </div>
          <p className="text-sm font-medium text-zinc-700">No {filter !== 'All' ? filter.toLowerCase() : ''} orders</p>
          <p className="mt-1 text-xs text-zinc-400">Orders will appear here when customers place them</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((order) => {
            const meta = STATUS_META[order.status as Status];
            const isUpdating = updating === order.id;
            const itemCount = order.items?.reduce((sum, item) => sum + item.quantity, 0) ?? 0;
            return (
              <div key={order.id} className="premium-card-hover rounded-2xl border border-zinc-200/80 bg-white p-4 shadow-sm hover:border-zinc-300/80 sm:p-5">
                <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-sm">
                      <span className="text-xs font-bold">#{order.id.slice(-3).toUpperCase()}</span>
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="text-sm font-semibold text-zinc-900">Order #{order.id.slice(-8).toUpperCase()}</p>
                        <StatusBadge status={order.status} />
                      </div>
                      <p className="mt-1 text-xs text-zinc-400">
                        {new Date(order.createdAt).toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' })}
                        {order.tableNumber ? ` · Table ${order.tableNumber}` : ''}
                        {itemCount > 0 ? ` · ${itemCount} item${itemCount === 1 ? '' : 's'}` : ''}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-3 border-t border-zinc-100 pt-4 lg:border-0 lg:pt-0">
                    <p className="text-lg font-semibold tracking-tight text-zinc-900 tabular-nums">GBP {(order.total / 100).toFixed(2)}</p>
                    {meta?.next ? (
                      <button
                        onClick={() => updateStatus(order.id, meta.next!)}
                        disabled={isUpdating}
                        className="rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
                      >
                        {isUpdating ? '...' : meta.nextLabel}
                      </button>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
