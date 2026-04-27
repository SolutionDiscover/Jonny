import Link from 'next/link';
import { SignUp } from '@clerk/nextjs';
import { DEV_AUTH_BYPASS } from '@/lib/dev-auth';

export default function SignUpPage() {
  if (DEV_AUTH_BYPASS) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Dev auth bypass
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900">
            Sign-up is bypassed in dev mode.
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
            Clerk is still installed, but this environment is using the mock authenticated user so product work can continue without auth friction.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Link
              href="/onboarding"
              className="inline-flex flex-1 items-center justify-center rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              Continue to onboarding
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex flex-1 items-center justify-center rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Open dashboard
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <SignUp fallbackRedirectUrl="/onboarding" signInFallbackRedirectUrl="/dashboard" />
    </div>
  );
}
