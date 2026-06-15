"use client";

import { useState } from "react";
import { Bell, Home, MessageCircle, Plus, Search, User } from "lucide-react";
import { Text } from "@/components/Text";
import { cn } from "@/lib/cn";
import { Avatar, Badge } from "./_ui";

const tabs = [
  { id: "home", label: "Home", icon: Home },
  { id: "search", label: "Search", icon: Search },
  { id: "inbox", label: "Inbox", icon: MessageCircle },
  { id: "you", label: "You", icon: User },
] as const;

type TabId = (typeof tabs)[number]["id"];

const feed = [
  { name: "Mara Chen", action: "shipped", target: "Onboarding v2", time: "2m", badge: "Shipped" },
  { name: "Theo Park", action: "commented on", target: "Pricing page", time: "18m", badge: null },
  { name: "Ada Singh", action: "invited you to", target: "Q3 Planning", time: "1h", badge: "Invite" },
  { name: "Leo Marín", action: "resolved", target: "Sync bug #214", time: "3h", badge: "Done" },
];

/**
 * App Shell — the frame every screen lives in.
 *
 * A quiet top bar, a scrollable content well, and a thumb-reachable tab
 * bar. The active tab is marked with the accent and a label, never a
 * hard border. This is the skeleton the other patterns slot into.
 */
export function AppShell() {
  const [tab, setTab] = useState<TabId>("home");

  return (
    <div className="flex h-full flex-col bg-bg">
      {/* Top bar */}
      <header className="flex items-center justify-between gap-md border-b border-border px-md py-3">
        <div className="flex flex-col">
          <Text variant="label" tone="subtle">
            Tuesday
          </Text>
          <Text variant="heading" as="h2">
            Today
          </Text>
        </div>
        <button
          type="button"
          aria-label="Notifications"
          className="relative flex h-10 w-10 items-center justify-center rounded-full text-muted hover:bg-surface-2 hover:text-text"
        >
          <Bell width={20} height={20} strokeWidth={1.75} aria-hidden />
          <span className="absolute right-2.5 top-2.5 h-2 w-2 rounded-full bg-accent ring-2 ring-bg" />
        </button>
      </header>

      {/* Content */}
      <div className="scrollbar-calm flex-1 space-y-xs overflow-y-auto p-md">
        {feed.map((item) => (
          <div key={item.target} className="flex items-center gap-sm rounded-lg bg-surface p-sm shadow-xs">
            <Avatar name={item.name} />
            <div className="min-w-0 flex-1">
              <Text variant="body" className="text-[0.9375rem] leading-snug">
                <span className="font-medium">{item.name}</span>{" "}
                <span className="text-muted">{item.action}</span>{" "}
                <span className="font-medium">{item.target}</span>
              </Text>
              <Text variant="caption" tone="subtle">
                {item.time} ago
              </Text>
            </div>
            {item.badge && <Badge tone="accent">{item.badge}</Badge>}
          </div>
        ))}
      </div>

      {/* Floating action */}
      <div className="pointer-events-none relative">
        <button
          type="button"
          aria-label="New post"
          className="pointer-events-auto absolute -top-14 right-md flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-contrast shadow-lg transition-transform duration-[var(--motion-fast)] active:scale-95"
        >
          <Plus width={22} height={22} strokeWidth={2} aria-hidden />
        </button>
      </div>

      {/* Tab bar */}
      <nav
        aria-label="Sections"
        className="grid grid-cols-4 border-t border-border bg-bg/90 pb-1 backdrop-blur-md"
      >
        {tabs.map(({ id, label, icon: TabIcon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              aria-current={active ? "page" : undefined}
              className={cn(
                "flex flex-col items-center gap-0.5 py-2 transition-colors duration-[var(--motion-fast)]",
                active ? "text-accent" : "text-subtle hover:text-muted",
              )}
            >
              <TabIcon width={22} height={22} strokeWidth={active ? 2 : 1.75} aria-hidden />
              <span className="font-sans text-[0.6875rem] font-medium">{label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
