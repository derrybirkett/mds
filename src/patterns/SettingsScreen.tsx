"use client";

import { type LucideIcon, Bell, ChevronRight, Globe, Lock, Moon, Palette, User } from "lucide-react";
import { Text } from "@/components/Text";
import { Avatar, ListGroup, Row, Toggle } from "./_ui";

type LinkRow = { kind: "link"; icon: LucideIcon; label: string; value?: string };
type SwitchRow = { kind: "switch"; icon: LucideIcon; label: string; on?: boolean };
type SettingRow = LinkRow | SwitchRow;

const groups: { label: string; rows: SettingRow[] }[] = [
  {
    label: "Account",
    rows: [
      { kind: "link", icon: User, label: "Name & photo", value: "Mara Chen" },
      { kind: "link", icon: Globe, label: "Language", value: "English" },
      { kind: "link", icon: Lock, label: "Privacy", value: "Friends" },
    ],
  },
  {
    label: "Preferences",
    rows: [
      { kind: "switch", icon: Bell, label: "Notifications", on: true },
      { kind: "switch", icon: Moon, label: "Quiet mode", on: false },
      { kind: "link", icon: Palette, label: "Appearance", value: "System" },
    ],
  },
];

const iconTile = "flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-surface-2 text-muted";

/**
 * Settings Screen — calm, grouped controls.
 *
 * iOS-style inset groups with monospace section labels. Toggles give
 * instant feedback; navigational rows reveal a soft chevron. No dense
 * tables, no heavy dividers between groups — just breathing room.
 */
export function SettingsScreen() {
  return (
    <div className="flex h-full flex-col bg-bg">
      <header className="border-b border-border px-md py-3">
        <Text variant="heading" as="h2">
          Settings
        </Text>
      </header>

      <div className="scrollbar-calm flex-1 space-y-lg overflow-y-auto p-md">
        {/* Identity card */}
        <div className="flex items-center gap-md rounded-lg bg-surface p-md shadow-sm">
          <Avatar name="Mara Chen" size="lg" />
          <div className="min-w-0 flex-1">
            <Text variant="heading" as="h3" className="text-lg">
              Mara Chen
            </Text>
            <Text variant="caption" tone="muted" truncate>
              mara@studio.co · Pro plan
            </Text>
          </div>
          <ChevronRight width={20} height={20} strokeWidth={1.75} className="text-subtle" aria-hidden />
        </div>

        {groups.map((group) => (
          <ListGroup key={group.label} label={group.label}>
            {group.rows.map((row) =>
              row.kind === "switch" ? (
                <Row key={row.label}>
                  <span className={iconTile}>
                    <row.icon width={18} height={18} strokeWidth={1.75} aria-hidden />
                  </span>
                  <Text variant="body" className="flex-1 text-[0.9375rem]">
                    {row.label}
                  </Text>
                  <Toggle defaultChecked={row.on} label={row.label} />
                </Row>
              ) : (
                <Row key={row.label} onClick={() => {}}>
                  <span className={iconTile}>
                    <row.icon width={18} height={18} strokeWidth={1.75} aria-hidden />
                  </span>
                  <Text variant="body" className="flex-1 text-[0.9375rem]">
                    {row.label}
                  </Text>
                  {row.value && (
                    <Text variant="caption" tone="subtle">
                      {row.value}
                    </Text>
                  )}
                  <ChevronRight width={18} height={18} strokeWidth={1.75} className="text-subtle" aria-hidden />
                </Row>
              ),
            )}
          </ListGroup>
        ))}
      </div>
    </div>
  );
}
