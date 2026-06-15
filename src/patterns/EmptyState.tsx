"use client";

import { FolderPlus, Import, Sparkles } from "lucide-react";
import { Button } from "@/components/Button";
import { Text } from "@/components/Text";

/**
 * Empty State — a friendly, forgiving beginning.
 *
 * Nothing here yet is treated as an opportunity, not an error. A soft
 * illustration, one warm line of copy, and a single obvious primary
 * action — with a quieter secondary path for people who'd rather import.
 */
export function EmptyState() {
  return (
    <div className="flex h-full flex-col bg-bg">
      <header className="border-b border-border px-md py-3">
        <Text variant="heading" as="h2">
          Projects
        </Text>
      </header>

      <div className="flex flex-1 flex-col items-center justify-center gap-lg px-lg text-center">
        {/* Illustration */}
        <div className="relative">
          <div className="flex h-24 w-24 items-center justify-center rounded-[var(--radius-xl)] bg-gradient-to-br from-accent/20 to-accent/5">
            <FolderPlus width={40} height={40} strokeWidth={1.5} className="text-accent" aria-hidden />
          </div>
          <span className="absolute -right-1 -top-1 flex h-8 w-8 items-center justify-center rounded-full bg-surface shadow-md">
            <Sparkles width={16} height={16} strokeWidth={1.75} className="text-warning" aria-hidden />
          </span>
        </div>

        <div className="flex max-w-[20rem] flex-col gap-xs">
          <Text variant="heading" as="h3" balance className="text-xl">
            Your first project starts here
          </Text>
          <Text variant="body" tone="muted" balance>
            Create a space for your work, or bring something over from another tool. It only takes a
            moment.
          </Text>
        </div>

        <div className="flex w-full max-w-[20rem] flex-col gap-sm">
          <Button iconStart={FolderPlus} fullWidth size="lg">
            New project
          </Button>
          <Button variant="ghost" iconStart={Import} fullWidth>
            Import existing
          </Button>
        </div>
      </div>
    </div>
  );
}
