import { ArrowUpRight, TriangleAlert } from 'lucide-react';
import type { ReactNode } from 'react';

const supportUrl = 'https://t.me/ton_console_bot';

export function AnalyticsShutdownBanner({ children }: { children: ReactNode }) {
  return (
    <div
      role="status"
      className="not-prose overflow-hidden rounded-xl border border-amber-300/70 bg-linear-to-r from-amber-50 via-amber-50 to-yellow-50 text-amber-950 dark:border-amber-500/30 dark:from-amber-500/10 dark:via-amber-500/10 dark:to-yellow-500/5 dark:text-amber-50"
    >
      <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex min-w-0 flex-1 items-start gap-3">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-amber-400/25 text-amber-600 ring-1 ring-amber-400/50 dark:bg-amber-400/15 dark:text-amber-300 dark:ring-amber-400/30">
            <TriangleAlert className="size-4" aria-hidden="true" />
          </span>
          <div className="grid min-w-0 gap-0.5 text-sm text-pretty text-amber-900/80 dark:text-amber-100/75 [&_a]:font-medium [&_a]:underline [&_a]:decoration-amber-500/60 [&_a]:underline-offset-3 [&_a:hover]:decoration-current [&_strong]:font-semibold [&_strong]:text-amber-950 dark:[&_strong]:text-amber-50">
            {children}
          </div>
        </div>
        <a
          href={supportUrl}
          target="_blank"
          rel="noreferrer"
          className="ml-11 inline-flex h-8 shrink-0 items-center justify-center gap-1.5 self-start rounded-md border border-amber-400/70 bg-amber-100/70 px-3 text-sm font-medium text-amber-950 transition-colors hover:bg-amber-200/80 focus-visible:ring-2 focus-visible:ring-amber-500/50 focus-visible:outline-none sm:ml-0 sm:self-center dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-50 dark:hover:bg-amber-400/20"
        >
          Contact support
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
