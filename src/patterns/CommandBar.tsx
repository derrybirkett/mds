"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Dialog } from "@base-ui-components/react/dialog";
import {
  type LucideIcon,
  ArrowRight,
  CornerDownLeft,
  FilePlus,
  Moon,
  Search,
  Settings,
  User,
  Users,
} from "lucide-react";
import { Text } from "@/components/Text";
import { cn } from "@/lib/cn";

type Command = { id: string; label: string; hint: string; icon: LucideIcon };

const commands: Command[] = [
  { id: "new", label: "New project", hint: "Create", icon: FilePlus },
  { id: "invite", label: "Invite teammate", hint: "Team", icon: Users },
  { id: "profile", label: "Open profile", hint: "Go to", icon: User },
  { id: "settings", label: "Settings", hint: "Go to", icon: Settings },
  { id: "theme", label: "Toggle dark mode", hint: "Theme", icon: Moon },
];

/**
 * Command Bar — keyboard-first navigation.
 *
 * Open with ⌘K (or the trigger), type to filter, move with the arrow
 * keys, and run with Enter. The active item is marked with the accent and
 * a Return glyph so the next action reads at a glance. Focus is trapped
 * and restored by Base UI's Dialog.
 */
export function CommandBar() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) => c.label.toLowerCase().includes(q));
  }, [query]);

  // Global ⌘K / Ctrl-K shortcut.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Reset transient state whenever the bar opens.
  useEffect(() => {
    if (open) {
      setQuery("");
      setActive(0);
    }
  }, [open]);

  useEffect(() => {
    setActive(0);
  }, [query]);

  const onListKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => Math.max(i - 1, 0));
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault();
      setOpen(false);
    }
  };

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        render={
          <button
            type="button"
            className="flex w-full items-center gap-sm rounded-lg bg-surface px-md py-2.5 text-left shadow-sm transition-colors hover:bg-surface-2"
          >
            <Search width={18} height={18} strokeWidth={1.75} className="text-subtle" aria-hidden />
            <span className="flex-1 font-sans text-[0.9375rem] text-subtle">Search or run a command</span>
            <kbd className="rounded-md bg-surface-2 px-1.5 py-0.5 font-mono text-[0.6875rem] text-muted">
              ⌘K
            </kbd>
          </button>
        }
      />
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px] transition-opacity duration-[var(--motion-base)] data-[ending-style]:opacity-0 data-[starting-style]:opacity-0" />
        <Dialog.Popup
          className={cn(
            "fixed left-1/2 top-[12vh] z-50 w-[min(36rem,calc(100vw-2rem))] -translate-x-1/2 overflow-hidden rounded-xl bg-surface shadow-lg outline-none",
            "transition-all duration-[var(--motion-base)] ease-[var(--ease-out)]",
            "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
            "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
          )}
          onKeyDown={onListKeyDown}
        >
          <Dialog.Title className="sr-only">Command bar</Dialog.Title>
          <div className="flex items-center gap-sm border-b border-border px-md">
            <Search width={18} height={18} strokeWidth={1.75} className="text-subtle" aria-hidden />
            {/* eslint-disable-next-line jsx-a11y/no-autofocus */}
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a command…"
              aria-label="Type a command"
              className="h-12 flex-1 bg-transparent font-sans text-text outline-none placeholder:text-subtle"
            />
          </div>
          <ul ref={listRef} className="max-h-72 overflow-y-auto p-2">
            {results.length === 0 ? (
              <li className="px-2 py-6 text-center">
                <Text variant="caption" tone="subtle">
                  No commands match “{query}”
                </Text>
              </li>
            ) : (
              results.map((command, index) => {
                const isActive = index === active;
                return (
                  <li key={command.id}>
                    <button
                      type="button"
                      onMouseMove={() => setActive(index)}
                      onClick={() => setOpen(false)}
                      className={cn(
                        "flex w-full items-center gap-sm rounded-md px-sm py-2.5 text-left",
                        isActive ? "bg-accent-subtle" : "hover:bg-surface-2",
                      )}
                    >
                      <command.icon
                        width={18}
                        height={18}
                        strokeWidth={1.75}
                        className={isActive ? "text-accent" : "text-muted"}
                        aria-hidden
                      />
                      <Text variant="body" className="flex-1 text-[0.9375rem]">
                        {command.label}
                      </Text>
                      <Text variant="label" tone="subtle">
                        {command.hint}
                      </Text>
                      {isActive ? (
                        <CornerDownLeft width={15} height={15} strokeWidth={1.75} className="text-accent" aria-hidden />
                      ) : (
                        <ArrowRight width={15} height={15} strokeWidth={1.75} className="text-subtle" aria-hidden />
                      )}
                    </button>
                  </li>
                );
              })
            )}
          </ul>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
