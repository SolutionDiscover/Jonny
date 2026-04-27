'use client';

import { useEffect, useState } from 'react';

interface AnalyticsEvent {
  id: string;
  type: string;
  data: { total?: number; status?: string; newStatus?: string } | null;
  createdAt: string;
}

function MetricCard({ label, value, sub, accent }: { label: string; value: string; sub: string; accent: string }) {
  return (
    <div className="bg-white rounded-xl border border-zinc-200 p-5">
      <p className="text-xs font-medium text-zinc-500 uppercase tracking-wide mb-3">{label}</p>
      <p className={`text-3xl font-bold tracking-tight ${accent}`}>{value}</p>
      <p className="mt-1 text-xs text-zinc-400">{sub}</p>
    </div>
  );
}

export default function AnalyticsPage() {
  const [events, setEvents] = useState<AnalyticsEvent[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/analytics/events')
      .then(r => r.ok ? r.json() : [])
      .then(setEvents)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-40 bg-zinc-200 rounded" />
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[0,1,2].map(i => <div key={i} className="h-28 bg-zinc-200 rounded-xl" />)}
        </div>
      </div>
    );
  }

  const orderEvents = events.filter(e => e.type === 'order_submitted');
  const totalRevenue = orderEvents.reduce((s, e) => s + (e.data?.total ?? 0), 0) / 100;
  const avgOrder = orderEvents.length ? totalRevenue / orderEvents.length : 0;

  const eventTypeLabel: Record<string, string> = {
    order_submitted: 'Order placed',
    order_status_changed: 'Status updated',
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-zinc-900">Analytics</h1>
        <p className="mt-1 text-sm text-zinc-500">Lifetime overview of your restaurant performance</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <MetricCard label="Total Revenue" value={`£${totalRevenue.toFixed(2)}`} sub="all orders" accent="text-emerald-600" />
        <MetricCard label="Orders" value={String(orderEvents.length)} sub="submitted" accent="text-indigo-600" />
        <MetricCard label="Avg. Order" value={`£${avgOrder.toFixed(2)}`} sub="per order" accent="text-zinc-900" />
      </div>

      <div className="bg-white rounded-xl border border-zinc-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-zinc-100">
          <h2 className="text-sm font-semibold text-zinc-900">Recent activity</h2>
          <p className="text-xs text-zinc-400 mt-0.5">Last {Math.min(events.length, 20)} events</p>
        </div>

        {events.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16 text-center">
            <div className="h-12 w-12 rounded-full bg-zinc-100 flex items-center justify-center mb-3">
              <svg className="h-6 w-6 text-zinc-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 013 19.875v-6.75zM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V8.625zM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 01-1.125-1.125V4.125z" />
              </svg>
            </div>
            <p className="text-sm font-medium text-zinc-700">No events yet</p>
            <p className="text-xs text-zinc-400 mt-1">Activity will appear here as customers place orders</p>
          </div>
        ) : (
          <div className="divide-y divide-zinc-50">
            {events.slice(0, 20).map((event) => (
              <div key={event.id} className="flex items-center justify-between px-6 py-3">
                <div className="flex items-center gap-3">
                  <div className={`h-2 w-2 rounded-full shrink-0 ${event.type === 'order_submitted' ? 'bg-emerald-400' : 'bg-blue-400'}`} />
                  <div>
                    <p className="text-sm font-medium text-zinc-900">{eventTypeLabel[event.type] ?? event.type}</p>
                    {event.data?.total && (
                      <p className="text-xs text-zinc-400">£{(event.data.total / 100).toFixed(2)}</p>
                    )}
                    {event.data?.newStatus && (
                      <p className="text-xs text-zinc-400">→ {event.data.newStatus.toLowerCase()}</p>
                    )}
                  </div>
                </div>
                <p className="text-xs text-zinc-400 shrink-0">
                  {new Date(event.createdAt).toLocaleString('en-GB', { dateStyle: 'short', timeStyle: 'short' })}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
