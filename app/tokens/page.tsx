import type { Metadata } from "next";
import { Card } from "@/components/Card";
import { Stack } from "@/components/Stack";
import { Text } from "@/components/Text";
import { PageHeader } from "@/app/_chrome/PageHeader";
import {
  colors,
  motion,
  radius,
  shadow,
  spacing,
  typography,
} from "@/tokens/tokens";

export const metadata: Metadata = {
  title: "Tokens",
  description: "Spacing, radius, motion, typography, shadows, and color — the foundations of MDS.",
};

export default function TokensPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Foundations"
        title="Tokens"
        description="Every value in MDS is a token, exposed as a CSS variable. Change a variable and the whole system moves with it — light and dark, mobile and desktop."
      />

      <Stack gap="2xl">
        {/* Colors */}
        <TokenSection title="Color" hint="Warm neutrals, one calm accent, and clear status hues.">
          <div className="grid grid-cols-2 gap-sm sm:grid-cols-3 lg:grid-cols-4">
            {colors.map((color) => (
              <Card key={color.cssVar} className="flex flex-col gap-sm">
                <span
                  className="h-14 w-full rounded-md ring-1 ring-inset ring-border"
                  style={{ backgroundColor: `var(${color.cssVar})` }}
                  aria-hidden
                />
                <div className="flex flex-col gap-0.5">
                  <Text variant="body" weight="medium" className="text-[0.875rem]">
                    {color.name}
                  </Text>
                  <code className="font-mono text-[0.6875rem] text-subtle">{color.cssVar}</code>
                  <Text variant="caption" tone="muted">
                    {color.role}
                  </Text>
                </div>
              </Card>
            ))}
          </div>
        </TokenSection>

        {/* Typography */}
        <TokenSection title="Typography" hint="Five roles. Mono for labels — the MDS signature.">
          <Card className="flex flex-col divide-y divide-border">
            {Object.values(typography).map((role) => (
              <div key={role.name} className="flex flex-col gap-xs py-md first:pt-0 last:pb-0 sm:flex-row sm:items-baseline sm:justify-between">
                <div
                  className={
                    role.mono
                      ? "font-mono uppercase tracking-[0.08em] text-text"
                      : "font-sans text-text"
                  }
                  style={{
                    fontSize: role.name === "Display" ? "2rem" : undefined,
                    fontWeight: role.weight,
                  }}
                >
                  {role.name}
                </div>
                <div className="flex flex-col gap-0.5 sm:items-end sm:text-right">
                  <Text variant="caption" tone="muted">
                    {role.usage}
                  </Text>
                  <code className="font-mono text-[0.6875rem] text-subtle">
                    {role.size} · {role.weight} · {role.mono ? "mono" : "sans"}
                  </code>
                </div>
              </div>
            ))}
          </Card>
        </TokenSection>

        {/* Spacing */}
        <TokenSection title="Spacing" hint="A 4-based scale for comfortable, consistent rhythm.">
          <Card className="flex flex-col gap-sm">
            {Object.entries(spacing).map(([name, value]) => (
              <div key={name} className="flex items-center gap-md">
                <code className="w-12 font-mono text-[0.75rem] text-muted">{name}</code>
                <span className="h-3 rounded-sm bg-accent/70" style={{ width: value }} aria-hidden />
                <Text variant="caption" tone="subtle">
                  {value}px
                </Text>
              </div>
            ))}
          </Card>
        </TokenSection>

        {/* Radius + Motion */}
        <div className="grid gap-2xl sm:grid-cols-2">
          <TokenSection title="Radius" hint="Soft, never sharp.">
            <Card className="flex flex-wrap items-end gap-lg">
              {Object.entries(radius)
                .filter(([name]) => name !== "full")
                .map(([name, value]) => (
                  <div key={name} className="flex flex-col items-center gap-xs">
                    <span
                      className="h-16 w-16 border-2 border-accent/60 bg-accent-subtle"
                      style={{ borderRadius: value }}
                      aria-hidden
                    />
                    <code className="font-mono text-[0.6875rem] text-subtle">
                      {name} · {value}px
                    </code>
                  </div>
                ))}
            </Card>
          </TokenSection>

          <TokenSection title="Motion" hint="Three durations. Subtle and functional.">
            <Card className="flex flex-col gap-md">
              {Object.entries(motion).map(([name, value]) => (
                <div key={name} className="group flex items-center gap-md">
                  <code className="w-12 font-mono text-[0.75rem] text-muted">{name}</code>
                  <div className="relative h-8 flex-1 overflow-hidden rounded-md bg-surface-2">
                    <span
                      className="absolute left-1 top-1 h-6 w-6 rounded-[6px] bg-accent transition-transform ease-[var(--ease-out)] group-hover:translate-x-[calc(100%+0.5rem)]"
                      style={{ transitionDuration: `${value}ms` }}
                      aria-hidden
                    />
                  </div>
                  <Text variant="caption" tone="subtle">
                    {value}ms
                  </Text>
                </div>
              ))}
              <Text variant="caption" tone="subtle">
                Hover the track to preview each duration.
              </Text>
            </Card>
          </TokenSection>
        </div>

        {/* Shadows */}
        <TokenSection title="Shadows" hint="Four soft elevations. Depth without weight.">
          <div className="grid grid-cols-2 gap-lg rounded-lg bg-surface-2 p-xl sm:grid-cols-4">
            {Object.entries(shadow).map(([name, description]) => (
              <div key={name} className="flex flex-col items-center gap-sm">
                <span
                  className="h-16 w-16 rounded-lg bg-surface"
                  style={{ boxShadow: `var(--shadow-${name})` }}
                  aria-hidden
                />
                <div className="flex flex-col items-center gap-0.5 text-center">
                  <code className="font-mono text-[0.6875rem] text-muted">{name}</code>
                  <Text variant="caption" tone="subtle" className="text-[0.6875rem] leading-tight">
                    {description}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </TokenSection>
      </Stack>
    </div>
  );
}

function TokenSection({
  title,
  hint,
  children,
}: {
  title: string;
  hint: string;
  children: React.ReactNode;
}) {
  return (
    <section className="flex flex-col gap-md">
      <div className="flex flex-col gap-2xs">
        <Text variant="heading" as="h2" className="text-xl">
          {title}
        </Text>
        <Text variant="body" tone="muted" className="text-[0.9375rem]">
          {hint}
        </Text>
      </div>
      {children}
    </section>
  );
}
