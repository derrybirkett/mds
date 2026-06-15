"use client";

import { useState } from "react";
import { ArrowLeft, Inbox, Star } from "lucide-react";
import { Text } from "@/components/Text";
import { cn } from "@/lib/cn";
import { Avatar, Badge } from "./_ui";

type Thread = {
  id: string;
  from: string;
  subject: string;
  preview: string;
  time: string;
  unread: boolean;
  body: string;
};

const threads: Thread[] = [
  {
    id: "1",
    from: "Ada Singh",
    subject: "Q3 planning notes",
    preview: "Pulled together the themes from last week…",
    time: "9:24",
    unread: true,
    body: "Pulled together the themes from last week's offsite. The headline: we're going calmer and faster. I'll turn this into a short doc by Friday — shout if you want a section.",
  },
  {
    id: "2",
    from: "Leo Marín",
    subject: "Sync bug is fixed",
    preview: "Turned out to be a race in the queue…",
    time: "8:02",
    unread: true,
    body: "Turned out to be a race in the queue worker. Patched, deployed, and added a regression test. Closing #214.",
  },
  {
    id: "3",
    from: "Studio Digest",
    subject: "5 reads on interface calm",
    preview: "This week: restraint as a feature…",
    time: "Mon",
    unread: false,
    body: "This week: restraint as a feature, the case against borders, and why motion should be invisible.",
  },
];

/**
 * List + Detail — a responsive master/detail flow.
 *
 * On narrow screens it behaves like a native app: the list pushes to a
 * full-screen detail with a back affordance. On wider screens the two
 * panes sit side by side. State is shared, so the selected thread stays
 * in sync across both layouts.
 */
export function ListDetail() {
  const [selectedId, setSelectedId] = useState<string>(threads[0]!.id);
  const [showDetail, setShowDetail] = useState(false);
  const selected = threads.find((t) => t.id === selectedId) ?? threads[0]!;

  return (
    <div className="flex h-full bg-bg">
      {/* List pane */}
      <div
        className={cn(
          "flex w-full flex-col border-border md:w-2/5 md:border-r",
          showDetail && "hidden md:flex",
        )}
      >
        <header className="flex items-center gap-xs border-b border-border px-md py-3">
          <Inbox width={18} height={18} strokeWidth={1.75} className="text-accent" aria-hidden />
          <Text variant="heading" as="h2" className="flex-1 text-lg">
            Inbox
          </Text>
          <Badge tone="accent">2 new</Badge>
        </header>
        <ul className="scrollbar-calm flex-1 divide-y divide-border overflow-y-auto">
          {threads.map((thread) => {
            const active = thread.id === selectedId;
            return (
              <li key={thread.id}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedId(thread.id);
                    setShowDetail(true);
                  }}
                  className={cn(
                    "flex w-full gap-sm px-md py-3 text-left transition-colors duration-[var(--motion-fast)]",
                    active ? "md:bg-accent-subtle" : "hover:bg-surface-2",
                  )}
                >
                  <Avatar name={thread.from} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-xs">
                      <Text variant="body" weight={thread.unread ? "semibold" : "regular"} truncate className="text-[0.9375rem]">
                        {thread.from}
                      </Text>
                      <Text variant="caption" tone="subtle">
                        {thread.time}
                      </Text>
                    </div>
                    <Text variant="body" truncate className="text-[0.875rem]">
                      {thread.subject}
                    </Text>
                    <Text variant="caption" tone="subtle" truncate>
                      {thread.preview}
                    </Text>
                  </div>
                  {thread.unread && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />}
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Detail pane */}
      <div className={cn("flex w-full flex-col md:w-3/5", !showDetail && "hidden md:flex")}>
        <header className="flex items-center gap-xs border-b border-border px-sm py-3 md:px-md">
          <button
            type="button"
            onClick={() => setShowDetail(false)}
            aria-label="Back to inbox"
            className="flex h-9 w-9 items-center justify-center rounded-full text-muted hover:bg-surface-2 hover:text-text md:hidden"
          >
            <ArrowLeft width={20} height={20} strokeWidth={1.75} aria-hidden />
          </button>
          <Text variant="body" weight="semibold" truncate className="flex-1">
            {selected.subject}
          </Text>
          <button
            type="button"
            aria-label="Star"
            className="flex h-9 w-9 items-center justify-center rounded-full text-subtle hover:bg-surface-2 hover:text-warning"
          >
            <Star width={18} height={18} strokeWidth={1.75} aria-hidden />
          </button>
        </header>
        <div className="scrollbar-calm flex-1 overflow-y-auto p-md">
          <div className="flex items-center gap-sm pb-md">
            <Avatar name={selected.from} />
            <div className="flex flex-col">
              <Text variant="body" weight="medium" className="text-[0.9375rem]">
                {selected.from}
              </Text>
              <Text variant="caption" tone="subtle">
                to me · {selected.time}
              </Text>
            </div>
          </div>
          <Text variant="body" className="leading-relaxed text-muted">
            {selected.body}
          </Text>
        </div>
      </div>
    </div>
  );
}
