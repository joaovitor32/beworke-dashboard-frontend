import Link from 'next/link';

import { APP_NAME } from '@/config/app-config';

export function AuthTemplate({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden px-4 py-10">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-emerald-100 via-stone-50 to-stone-200 dark:from-emerald-950/40 dark:via-zinc-950 dark:to-zinc-900"
      />
      <div className="border-divider bg-background/90 relative z-10 w-full max-w-md rounded-2xl border p-6 shadow-sm backdrop-blur sm:p-8">
        <div className="mb-6 text-center">
          <Link className="text-foreground text-sm font-semibold tracking-wide uppercase" href="/">
            {APP_NAME}
          </Link>
        </div>
        {children}
      </div>
    </div>
  );
}
