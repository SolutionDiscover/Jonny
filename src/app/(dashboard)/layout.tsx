import Link from 'next/link';
import { redirect } from 'next/navigation';
import { DEV_AUTH_BYPASS } from '@/lib/dev-auth';
import { getCurrentOrganization } from '@/lib/auth';
import { NavLinks } from '@/components/NavLinks';
import { SafeUserButton } from '@/components/SafeUserButton';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  let org;
  try {
    org = await getCurrentOrganization();
  } catch {
    if (!DEV_AUTH_BYPASS) {
      redirect('/onboarding');
    }
  }

  if (!org) {
    if (!DEV_AUTH_BYPASS) {
      redirect('/onboarding');
    }
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="sticky top-0 z-40 border-b border-zinc-200 bg-white/90 backdrop-blur-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-14 items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <Link href="/dashboard" className="flex items-center gap-2 shrink-0">
                <div className="h-7 w-7 rounded-lg bg-zinc-900 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">C</span>
                </div>
                <span className="font-semibold text-zinc-900 text-sm">Choise</span>
              </Link>
              <NavLinks />
            </div>
            <div className="flex items-center gap-3">
              <span className="hidden text-xs text-zinc-400 sm:block truncate max-w-[160px]">
                {org?.name ?? 'Choise Demo Bistro'}
              </span>
              <SafeUserButton />
            </div>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
    </div>
  );
}
