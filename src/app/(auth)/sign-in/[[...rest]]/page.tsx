import Link from 'next/link';
import { SignIn } from '@clerk/nextjs';
import { DEV_AUTH_BYPASS } from '@/lib/dev-auth';

export default function SignInPage() {
  if (DEV_AUTH_BYPASS) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-zinc-50 px-4">
        <div className="w-full max-w-md rounded-2xl border border-zinc-200 bg-white p-6 text-center shadow-sm">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
            Dev auth bypass
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-900">
            Sign-in is bypassed in dev mode.
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-zinc-500">
            Clerk is still available for production mode. In this environment, the mock restaurant owner is already signed in.
          </p>
          <div className="mt-6 flex flex-col gap-2 sm:flex-row">
            <Link
              href="/dashboard"
              className="inline-flex flex-1 items-center justify-center rounded-lg bg-zinc-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-zinc-800"
            >
              Open dashboard
            </Link>
            <Link
              href="/"
              className="inline-flex flex-1 items-center justify-center rounded-lg border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-700 transition-colors hover:bg-zinc-50"
            >
              Back to homepage
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center">
      <SignIn fallbackRedirectUrl="/dashboard" signUpFallbackRedirectUrl="/onboarding" />
    </div>
  );
}
