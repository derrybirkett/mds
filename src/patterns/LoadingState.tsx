"use client";

import { Text } from "@/components/Text";
import { Skeleton } from "./_ui";

/**
 * Loading State — calm placeholders, not spinners.
 *
 * Skeletons mirror the real layout so the page doesn't jump when content
 * arrives. A gentle pulse signals activity without anxiety. This is the
 * loading face of the App Shell feed.
 */
export function LoadingState() {
  return (
    <div className="flex h-full flex-col bg-bg">
      <header className="flex items-center justify-between border-b border-border px-md py-3">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-2.5 w-16" />
          <Skeleton className="h-5 w-24" />
        </div>
        <Skeleton className="h-10 w-10 rounded-full" />
      </header>

      <div className="flex-1 space-y-xs p-md" aria-busy="true" aria-live="polite">
        <Text variant="label" tone="subtle" className="sr-only">
          Loading content
        </Text>
        {Array.from({ length: 5 }).map((_, index) => (
          <div key={index} className="flex items-center gap-sm rounded-lg bg-surface p-sm shadow-xs">
            <Skeleton className="h-10 w-10 rounded-full" />
            <div className="flex flex-1 flex-col gap-2xs">
              <Skeleton className="h-3.5" style={{ width: `${70 - index * 6}%` }} />
              <Skeleton className="h-2.5 w-20" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
