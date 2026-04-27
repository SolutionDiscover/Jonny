'use client';

import { UserButton } from '@clerk/nextjs';
import { DEV_AUTH_BYPASS, mockDevUser } from '@/lib/dev-auth';

export function SafeUserButton() {
  if (DEV_AUTH_BYPASS) {
    const initials = mockDevUser.fullName
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2);

    return (
      <div
        title={`${mockDevUser.fullName} (${mockDevUser.email})`}
        className="flex h-8 w-8 items-center justify-center rounded-full bg-zinc-900 text-xs font-semibold text-white ring-1 ring-zinc-200"
      >
        {initials}
      </div>
    );
  }

  return <UserButton />;
}
