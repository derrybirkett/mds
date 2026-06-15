import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * PhoneFrame — a calm device bezel for showcasing mobile patterns.
 *
 * Purely presentational chrome: a soft-rounded frame with a status bar so
 * the mobile-first patterns read as real screens. The content area is a
 * fixed-height, overflow-clipped well that each pattern fills.
 */
export function PhoneFrame({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[360px] rounded-[2.25rem] bg-surface p-2 shadow-lg ring-1 ring-border",
        className,
      )}
    >
      <div className="overflow-hidden rounded-[1.75rem] ring-1 ring-border">
        {/* Status bar */}
        <div className="flex h-9 items-center justify-between bg-bg px-lg pt-1">
          <span className="font-mono text-[0.6875rem] font-medium text-text">9:41</span>
          <span className="flex items-center gap-1" aria-hidden>
            <span className="h-1.5 w-1.5 rounded-full bg-text/70" />
            <span className="h-1.5 w-1.5 rounded-full bg-text/70" />
            <span className="h-2 w-3 rounded-[3px] border border-text/50" />
          </span>
        </div>
        {/* Screen */}
        <div className="h-[560px]">{children}</div>
      </div>
    </div>
  );
}
