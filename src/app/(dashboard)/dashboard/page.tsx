'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

interface Stats {
  totalOrders: number;
  totalRevenue: number;
  pendingOrders: number;
  completedOrders: number;
}

interface OrderSummary {
  id: string;
  status: string;
  total: number;
  createdAt: string;
  tableId?: string;
  tableNumber?: number | null;
}

interface AnalyticsEvent {
  type: string;
  data?: { total?: number };
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    PENDING: 'bg-amber-50 text-amber-700 ring-amber-200',
    CONFIRMED: 'bg-sky-50 text-sky-700 ring-sky-200',
    PREPARING: 'bg-rose-50 text-rose-700 ring-rose-200',
    READY: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    COMPLETED: 'bg-zinc-100 text-zinc-600 ring-zinc-200',
  };
  return (
    <span className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${map[status] ?? 'bg-zinc-100 text-zinc-600 ring-zinc-200'}`}>
      {status.charAt(0) + status.slice(1).toLowerCase()}
    </span>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats>({ totalOrders: 0, totalRevenue: 0, pendingOrders: 0, completedOrders: 0 });
  const [recentOrders, setRecentOrders] = useState<OrderSummary[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const [ordersRes, eventsRes] = await Promise.all([fetch('/api/orders'), fetch('/api/analytics/events')]);
        if (ordersRes.ok && eventsRes.ok) {
          const orders: OrderSummary[] = await ordersRes.json();
          const events: AnalyticsEvent[] = await eventsRes.json();
          const orderEvents = events.filter((e) => e.type === 'order_submitted');
          setStats({
            totalOrders: orderEvents.length,
            totalRevenue: orderEvents.reduce((s, e) => s + (e.data?.total ?? 0), 0) / 100,
            pendingOrders: orders.filter((o) => o.status === 'PENDING').length,
            completedOrders: orders.filter((o) => o.status === 'COMPLETED').length,
          });
          setRecentOrders(orders.slice(0, 5));
        }
      } catch { /* silent */ }
      finally { setLoading(false); }
    })();
  }, []);

  if (loading) {
    return (
      <div className="space-y-8 animate-pulse">
        <div className="h-32 rounded-3xl bg-zinc-200" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map(i => <div key={i} className="h-32 rounded-2xl bg-zinc-200" />)}
        </div>
        <div className="h-72 rounded-2xl bg-zinc-200" />
      </div>
    );
  }

  const statCards = [
    { label: 'Revenue', value: `GBP ${stats.totalRevenue.toFixed(2)}`, sub: 'all time', color: 'text-emerald-600', bg: 'bg-emerald-50', icon: 'GBP' },
    { label: 'Total orders', value: String(stats.totalOrders), sub: 'submitted', color: 'text-indigo-600', bg: 'bg-indigo-50', icon: '#' },
    { label: 'Pending', value: String(stats.pendingOrders), sub: 'need attention', color: 'text-amber-600', bg: 'bg-amber-50', icon: '!' },
    { label: 'Completed', value: String(stats.completedOrders), sub: 'fulfilled', color: 'text-zinc-600', bg: 'bg-zinc-100', icon: 'OK' },
  ];

  const quickLinks = [
    { href: '/dashboard/orders', label: 'View orders', desc: 'Live queue' },
    { href: '/dashboard/menu', label: 'Edit menu', desc: 'Items and prices' },
    { href: '/dashboard/tables', label: 'Tables', desc: 'QR codes' },
    { href: '/dashboard/analytics', label: 'Analytics', desc: 'Trends' },
  ];

  return (
    <div className="space-y-8">
      <div className="mesh-dark relative overflow-hidden rounded-3xl p-6 text-white shadow-sm ring-1 ring-white/10 sm:p-8">
        <div
          aria-hidden
          className="absolute inset-0 opacity-80"
        />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/55">
              Live overview
            </p>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Your venue at a glance.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Orders, revenue, and table activity in one calm command view.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm sm:flex">
            <Link
              href="/dashboard/orders"
              className="rounded-full bg-white px-4 py-2 text-center font-semibold text-zinc-900 transition-colors hover:bg-zinc-100"
            >
              View orders
            </Link>
            <Link
              href="/dashboard/tables"
              className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-center font-medium text-white transition-colors hover:bg-white/10"
            >
              Tables
            </Link>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card) => (
          <div key={card.label} className="premium-card-hover rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm hover:border-zinc-300/80">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">{card.label}</span>
              <div className={`flex h-9 min-w-9 items-center justify-center rounded-xl px-2 text-xs font-bold ${card.bg} ${card.color}`}>
                {card.icon}
              </div>
            </div>
            <p className="text-3xl font-semibold tracking-tight text-zinc-900 tabular-nums">{card.value}</p>
            <p className="mt-1 text-xs text-zinc-400">{card.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm">
          <div className="mb-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Shortcuts
            </p>
            <h2 className="mt-1 text-lg font-semibold tracking-tight text-zinc-900">
              Quick actions
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="premium-card-hover flex min-h-24 flex-col justify-between rounded-xl border border-zinc-200/80 bg-zinc-50 p-4 hover:border-zinc-300 hover:bg-white"
              >
                <p className="text-sm font-semibold text-zinc-900">{link.label}</p>
                <p className="text-xs text-zinc-400">{link.desc}</p>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-zinc-200/80 bg-white p-5 shadow-sm lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Queue
              </p>
              <h2 className="mt-1 text-lg font-semibold tracking-tight text-zinc-900">Recent orders</h2>
            </div>
            <Link href="/dashboard/orders" className="rounded-full border border-zinc-200 px-3 py-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50">View all</Link>
          </div>

          {recentOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-10 text-center">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100">
                <svg className="h-5 w-5 text-zinc-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 002.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 00-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 00.75-.75 2.25 2.25 0 00-.1-.664m-5.8 0A2.251 2.251 0 0113.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25z" />
                </svg>
              </div>
              <p className="text-sm font-medium text-zinc-700">No orders yet</p>
              <p className="mt-1 text-xs text-zinc-400">Set up your tables and share QR codes to get started</p>
              <Link href="/dashboard/tables" className="mt-4 rounded-full bg-zinc-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-zinc-800">
                Set up tables
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-zinc-100">
              {recentOrders.map((order) => (
                <div key={order.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-zinc-900">Order #{order.id.slice(-8).toUpperCase()}</p>
                    <p className="text-xs text-zinc-400">
                      {new Date(order.createdAt).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })}
                      {order.tableNumber ? ` · Table ${order.tableNumber}` : ''}
                    </p>
                  </div>
                  <div className="flex items-center justify-between gap-3 sm:justify-end">
                    <StatusBadge status={order.status} />
                    <span className="text-sm font-semibold text-zinc-900 tabular-nums">GBP {(order.total / 100).toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
