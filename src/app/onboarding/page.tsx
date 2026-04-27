// src/app/onboarding/page.tsx
'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function OnboardingPage() {
  const [restaurantName, setRestaurantName] = useState('');
  const [locationName, setLocationName] = useState('');
  const [locationAddress, setLocationAddress] = useState('');
  const [cuisine, setCuisine] = useState('British');
  const [currency, setCurrency] = useState('GBP');
  const [menuName, setMenuName] = useState('Dinner Menu');
  const [itemName, setItemName] = useState('House Special');
  const [itemPrice, setItemPrice] = useState('1299');
  const [tableNumber, setTableNumber] = useState('1');
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [canOpenDashboard, setCanOpenDashboard] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage('');
    setCanOpenDashboard(false);

    try {
      const response = await fetch('/api/onboarding', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          restaurantName,
          locationName,
          locationAddress,
          cuisine,
          currency,
          menuName,
          itemName,
          itemPrice: Number(itemPrice),
          tableNumber: Number(tableNumber),
        }),
      });

      if (response.ok) {
        router.push('/dashboard');
      } else {
        const json = await response.json();
        if (json?.code === 'ORGANIZATION_ALREADY_EXISTS') {
          setCanOpenDashboard(true);
        }
        setErrorMessage(json?.error || 'Failed to complete onboarding');
      }
    } catch {
      setErrorMessage('Error creating your restaurant. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">
      <div className="max-w-3xl w-full bg-white rounded-3xl shadow-xl p-8">
        <div className="mb-8 text-center">
          <h2 className="text-3xl font-bold text-gray-900">Quick setup for your restaurant</h2>
          <p className="mt-2 text-gray-600">Create your first location, menu item, and table in one easy step.</p>
        </div>

        {errorMessage && (
          <div
            className={[
              'mb-6 rounded-lg border p-4 text-sm',
              canOpenDashboard
                ? 'border-amber-200 bg-amber-50 text-amber-900'
                : 'border-red-200 bg-red-50 text-red-700',
            ].join(' ')}
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p>{errorMessage}</p>
              {canOpenDashboard ? (
                <button
                  type="button"
                  onClick={() => router.push('/dashboard')}
                  className="inline-flex items-center justify-center rounded-xl bg-zinc-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800"
                >
                  Open dashboard
                </button>
              ) : null}
            </div>
          </div>
        )}

        <form className="grid gap-6" onSubmit={handleSubmit}>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">Restaurant name</label>
              <input
                suppressHydrationWarning
                required
                value={restaurantName}
                onChange={(e) => setRestaurantName(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Cuisine / category</label>
              <input
                suppressHydrationWarning
                required
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
              />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-gray-700">Location name</label>
              <input
                suppressHydrationWarning
                required
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Currency</label>
              <select
                suppressHydrationWarning
                required
                value={currency}
                onChange={(e) => setCurrency(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-gray-300 bg-white px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
              >
                <option value="GBP">GBP</option>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">Location address</label>
            <input
              suppressHydrationWarning
              required
              value={locationAddress}
              onChange={(e) => setLocationAddress(e.target.value)}
              className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div>
              <label className="block text-sm font-medium text-gray-700">Menu name</label>
              <input
                suppressHydrationWarning
                required
                value={menuName}
                onChange={(e) => setMenuName(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">First item</label>
              <input
                suppressHydrationWarning
                required
                value={itemName}
                onChange={(e) => setItemName(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Price (pence)</label>
              <input
                suppressHydrationWarning
                required
                type="number"
                min="1"
                value={itemPrice}
                onChange={(e) => setItemPrice(e.target.value)}
                className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">First table number</label>
            <input
              suppressHydrationWarning
              required
              type="number"
              min="1"
              value={tableNumber}
              onChange={(e) => setTableNumber(e.target.value)}
              className="mt-1 block w-full rounded-xl border border-gray-300 px-4 py-3 focus:border-indigo-500 focus:outline-none focus:ring-indigo-500"
            />
          </div>

          <button
            suppressHydrationWarning
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-indigo-600 px-6 py-3 text-base font-semibold text-white shadow-sm transition hover:bg-indigo-700 disabled:opacity-50"
          >
            {loading ? 'Setting up your restaurant…' : 'Create restaurant and start ordering'}
          </button>
        </form>
      </div>
    </div>
  );
}
