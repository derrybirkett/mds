import type { ComponentType } from "react";
import { AppShell } from "./AppShell";
import { SettingsScreen } from "./SettingsScreen";
import { ProfileScreen } from "./ProfileScreen";
import { ListDetail } from "./ListDetail";
import { SearchScreen } from "./SearchScreen";
import { CommandBar } from "./CommandBar";
import { AIChatScreen } from "./AIChatScreen";
import { EmptyState } from "./EmptyState";
import { LoadingState } from "./LoadingState";

export type PatternFrame = "device" | "card";

export interface PatternEntry {
  slug: string;
  name: string;
  description: string;
  principles: string[];
  /** How to present the pattern: in a phone device or a flat card. */
  frame: PatternFrame;
  Component: ComponentType;
}

export const patterns: PatternEntry[] = [
  {
    slug: "app-shell",
    name: "App Shell",
    description:
      "The frame every screen lives in: a quiet top bar, a scrollable content well, and a thumb-friendly tab bar.",
    principles: ["Clear", "Fast"],
    frame: "device",
    Component: AppShell,
  },
  {
    slug: "settings",
    name: "Settings Screen",
    description:
      "Grouped, inset controls with instant toggles and soft chevrons — dense information made calm.",
    principles: ["Calm", "Clear"],
    frame: "device",
    Component: SettingsScreen,
  },
  {
    slug: "profile",
    name: "Profile Screen",
    description:
      "A warm, human introduction: gradient cover, overlapping avatar, airy stats, and an obvious next step.",
    principles: ["Friendly", "Clear"],
    frame: "device",
    Component: ProfileScreen,
  },
  {
    slug: "list-detail",
    name: "List + Detail",
    description:
      "A responsive master/detail flow that pushes to full-screen on mobile and splits into two panes on wider screens.",
    principles: ["Fast", "Clear"],
    frame: "device",
    Component: ListDetail,
  },
  {
    slug: "search",
    name: "Search Screen",
    description:
      "Forgiving discovery: recents and trending fill the empty field, results filter live, and a clear button is always near.",
    principles: ["Fast", "Forgiving"],
    frame: "device",
    Component: SearchScreen,
  },
  {
    slug: "ai-chat",
    name: "AI Chat Screen",
    description:
      "A calm conversation with an assistant — gentle bubble reveals, a thinking indicator, and reply suggestions.",
    principles: ["Friendly", "Calm"],
    frame: "device",
    Component: AIChatScreen,
  },
  {
    slug: "empty-state",
    name: "Empty State",
    description:
      "Nothing here yet, framed as an opportunity: a soft illustration, one warm line, and a single obvious action.",
    principles: ["Friendly", "Forgiving"],
    frame: "device",
    Component: EmptyState,
  },
  {
    slug: "loading-state",
    name: "Loading State",
    description:
      "Skeletons that mirror the real layout so nothing jumps when content lands. Calm placeholders, never spinners.",
    principles: ["Calm", "Fast"],
    frame: "device",
    Component: LoadingState,
  },
  {
    slug: "command-bar",
    name: "Command Bar",
    description:
      "Keyboard-first navigation. Open with ⌘K, type to filter, move with arrows, run with Enter.",
    principles: ["Fast", "Clear"],
    frame: "card",
    Component: CommandBar,
  },
];
