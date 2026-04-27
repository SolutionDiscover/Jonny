'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import QRCode from 'qrcode';

interface Table {
  id: string;
  locationId: string;
  number: number;
  qrCodeUrl?: string;
}

export default function TablesPage() {
  const [tables, setTables] = useState<Table[]>([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState<string | null>(null);

  useEffect(() => {
    fetch('/api/tables')
      .then(r => r.ok ? r.json() : [])
      .then(setTables)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const generateQR = async (tableId: string) => {
    const table = tables.find(t => t.id === tableId);
    if (!table) return;
    setGenerating(tableId);
    try {
      const url = `${window.location.origin}/ordering/${table.locationId}/${table.id}`;
      const qrDataUrl = await QRCode.toDataURL(url, { margin: 2, width: 200 });
      await fetch(`/api/tables/${tableId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ qrCodeUrl: qrDataUrl }),
      });
      const res = await fetch('/api/tables');
      if (res.ok) setTables(await res.json());
    } catch { /* silent */ }
    finally { setGenerating(null); }
  };

  const getOrderingUrl = (table: Table) =>
    `${typeof window !== 'undefined' ? window.location.origin : ''}/ordering/${table.locationId}/${table.id}`;

  const downloadQR = (table: Table) => {
    if (!table.qrCodeUrl) return;
    const a = document.createElement('a');
    a.href = table.qrCodeUrl;
    a.download = `table-${table.number}-qr.png`;
    a.click();
  };

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-32 rounded-3xl bg-zinc-200" />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map(i => <div key={i} className="h-72 rounded-2xl bg-zinc-200" />)}
        </div>
      </div>
    );
  }

  const isQrImage = (qrCodeUrl?: string) => Boolean(qrCodeUrl?.startsWith('data:image/'));
  const readyCount = tables.filter(table => isQrImage(table.qrCodeUrl)).length;

  return (
    <div className="space-y-8">
      <div className="mesh-light relative overflow-hidden rounded-3xl p-6 shadow-sm ring-1 ring-zinc-200/80 sm:p-8">
        <div
          aria-hidden
          className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-zinc-900 via-emerald-500/80 to-sky-500/80"
        />
        <div className="relative flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Table ordering
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
              Tables
            </h1>
            <p className="mt-2 text-sm leading-relaxed text-zinc-500">
              {tables.length} tables, {readyCount} QR codes ready for guests.
            </p>
          </div>
          <div className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2.5 text-sm font-semibold text-zinc-700 sm:w-auto">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Ready for QR service
          </div>
        </div>
      </div>

      {tables.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-20 text-center shadow-sm">
          <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-zinc-100">
            <svg className="h-7 w-7 text-zinc-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5zM3.75 14.625c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5a1.125 1.125 0 01-1.125-1.125v-4.5zM13.5 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 0113.5 9.375v-4.5z" />
            </svg>
          </div>
          <p className="text-base font-semibold text-zinc-800">No tables yet</p>
          <p className="mt-2 max-w-sm text-sm leading-relaxed text-zinc-500">
            Add your tables and generate QR codes so customers can scan and order directly from their seats.
          </p>
          <p className="mt-6 rounded-full bg-zinc-100 px-4 py-2 text-xs font-medium text-zinc-500">
            Tables appear here after venue setup.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tables.map((table) => {
            const orderingUrl = getOrderingUrl(table);
            return (
              <div key={table.id} className="premium-card-hover overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-sm hover:border-zinc-300/80">
                <div className="flex items-center justify-between border-b border-zinc-100 px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-sm">
                      <span className="text-sm font-bold">{table.number}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-zinc-900">Table {table.number}</p>
                      <p className="text-xs text-zinc-400">
                        {isQrImage(table.qrCodeUrl) ? 'QR ready' : 'No QR code'}
                      </p>
                    </div>
                  </div>
                  <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${
                    isQrImage(table.qrCodeUrl)
                      ? 'bg-emerald-50 text-emerald-700 ring-emerald-200'
                      : 'bg-zinc-100 text-zinc-600 ring-zinc-200'
                  }`}>
                    <span className={`h-1.5 w-1.5 rounded-full ${isQrImage(table.qrCodeUrl) ? 'bg-emerald-400' : 'bg-zinc-400'}`} />
                    {isQrImage(table.qrCodeUrl) ? 'Ready' : 'Draft'}
                  </span>
                </div>

                <div className="p-5">
                  {isQrImage(table.qrCodeUrl) ? (
                    <div className="space-y-4">
                      <div className="flex justify-center rounded-2xl bg-zinc-50 p-4 ring-1 ring-inset ring-zinc-100">
                        <Image
                          src={table.qrCodeUrl!}
                          alt={`QR for table ${table.number}`}
                          width={148}
                          height={148}
                          unoptimized
                          className="rounded-lg"
                        />
                      </div>
                      <div className="rounded-xl bg-zinc-50 px-3 py-2 ring-1 ring-inset ring-zinc-100">
                        <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400">Ordering URL</p>
                        <p className="break-all font-mono text-xs leading-relaxed text-zinc-600">
                          {orderingUrl}
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => downloadQR(table)}
                          className="rounded-full border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
                        >
                          Download
                        </button>
                        <button
                          onClick={() => generateQR(table.id)}
                          disabled={generating === table.id}
                          className="rounded-full border border-zinc-200 bg-white px-3 py-2 text-xs font-semibold text-zinc-700 transition-colors hover:bg-zinc-50 disabled:opacity-50"
                        >
                          {generating === table.id ? 'Generating...' : 'Regenerate'}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 text-center">
                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-zinc-100">
                        <svg className="h-6 w-6 text-zinc-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 4.875c0-.621.504-1.125 1.125-1.125h4.5c.621 0 1.125.504 1.125 1.125v4.5c0 .621-.504 1.125-1.125 1.125h-4.5A1.125 1.125 0 013.75 9.375v-4.5z" />
                        </svg>
                      </div>
                      <p className="mb-4 text-sm font-medium text-zinc-600">No QR code yet</p>
                      <button
                        onClick={() => generateQR(table.id)}
                        disabled={generating === table.id}
                        className="w-full rounded-full bg-zinc-900 px-3 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-zinc-800 disabled:opacity-50"
                      >
                        {generating === table.id ? 'Generating...' : 'Generate QR code'}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
