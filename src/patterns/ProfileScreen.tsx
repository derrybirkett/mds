"use client";

import { MapPin, MessageCircle, UserPlus } from "lucide-react";
import { Button } from "@/components/Button";
import { Text } from "@/components/Text";
import { Avatar, Badge } from "./_ui";

const stats = [
  { label: "Projects", value: "24" },
  { label: "Followers", value: "1.2k" },
  { label: "Following", value: "318" },
];

const work = [
  { title: "Aurora", note: "Design system · 2025", tone: "accent" as const },
  { title: "Field Notes", note: "iOS app · 2024", tone: "neutral" as const },
  { title: "Tide", note: "Brand identity · 2024", tone: "neutral" as const },
];

/**
 * Profile Screen — a warm, human introduction.
 *
 * A soft gradient header sets the tone, the avatar overlaps the seam for
 * depth, and stats sit in an airy row. Primary and secondary actions are
 * paired so the next step is always obvious.
 */
export function ProfileScreen() {
  return (
    <div className="scrollbar-calm flex h-full flex-col overflow-y-auto bg-bg">
      {/* Cover */}
      <div className="h-28 shrink-0 bg-gradient-to-br from-accent/30 via-accent/10 to-transparent" />

      <div className="flex flex-col gap-lg px-md pb-lg">
        {/* Identity */}
        <div className="-mt-10 flex items-end justify-between">
          <span className="rounded-full ring-4 ring-bg">
            <Avatar name="Theo Park" size="lg" />
          </span>
          <Badge tone="success">Available</Badge>
        </div>

        <div className="flex flex-col gap-2xs">
          <div className="flex items-center gap-xs">
            <Text variant="heading" as="h2" className="text-xl">
              Theo Park
            </Text>
          </div>
          <Text variant="body" tone="muted" className="text-[0.9375rem]">
            Product designer focused on calm, fast interfaces. Currently building tools for small
            teams.
          </Text>
          <div className="flex items-center gap-xs pt-1">
            <MapPin width={15} height={15} strokeWidth={1.75} className="text-subtle" aria-hidden />
            <Text variant="caption" tone="subtle">
              Lisbon, Portugal
            </Text>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-sm">
          <Button iconStart={UserPlus} fullWidth>
            Follow
          </Button>
          <Button variant="secondary" iconStart={MessageCircle} fullWidth>
            Message
          </Button>
        </div>

        {/* Stats */}
        <div className="flex items-center justify-around rounded-lg bg-surface py-md shadow-sm">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-0.5">
              <Text variant="heading" as="span" className="text-lg">
                {stat.value}
              </Text>
              <Text variant="label" tone="subtle">
                {stat.label}
              </Text>
            </div>
          ))}
        </div>

        {/* Work */}
        <div className="flex flex-col gap-sm">
          <Text variant="label" tone="subtle">
            Selected work
          </Text>
          <div className="flex flex-col gap-xs">
            {work.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between rounded-lg bg-surface px-md py-3 shadow-xs"
              >
                <div className="flex flex-col">
                  <Text variant="body" weight="medium" className="text-[0.9375rem]">
                    {item.title}
                  </Text>
                  <Text variant="caption" tone="subtle">
                    {item.note}
                  </Text>
                </div>
                {item.tone === "accent" && <Badge tone="accent">Featured</Badge>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
