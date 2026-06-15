import Link from "next/link";
import {
  type LucideIcon,
  ArrowRight,
  Feather,
  Gauge,
  HeartHandshake,
  Layers,
  LifeBuoy,
  Palette,
  Shapes,
  Sparkles,
  Wind,
} from "lucide-react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Stack } from "@/components/Stack";
import { Text } from "@/components/Text";
import { Badge } from "@/patterns/_ui";
import { patterns } from "@/patterns/registry";
import { spacing, radius } from "@/tokens/tokens";

const principles: { name: string; icon: LucideIcon; blurb: string }[] = [
  { name: "Friendly", icon: HeartHandshake, blurb: "Warm by default. Speaks plainly, never shouts." },
  { name: "Calm", icon: Wind, blurb: "Quiet surfaces. Motion that soothes, not startles." },
  { name: "Clear", icon: Feather, blurb: "One obvious next step. Hierarchy you can feel." },
  { name: "Fast", icon: Gauge, blurb: "Instant feedback. Nothing in the way." },
  { name: "Forgiving", icon: LifeBuoy, blurb: "Easy to undo. Mistakes are never dead ends." },
];

const pillars: { href: string; label: string; title: string; blurb: string; icon: LucideIcon }[] = [
  {
    href: "/tokens",
    label: "Foundations",
    title: "Tokens",
    blurb: "Spacing, radius, type, motion, and color — exposed as CSS variables.",
    icon: Palette,
  },
  {
    href: "/components",
    label: "Building blocks",
    title: "Components",
    blurb: "Eight calm, accessible primitives. Dark mode and mobile, first.",
    icon: Shapes,
  },
  {
    href: "/patterns",
    label: "The point",
    title: "Patterns",
    blurb: "Nine real product screens. This is where the system earns its keep.",
    icon: Layers,
  },
];

export default function HomePage() {
  return (
    <Stack gap="3xl" className="pt-md">
      {/* Hero */}
      <section className="flex flex-col gap-lg pt-lg">
        <Badge tone="accent">Mobile-first · AI-native</Badge>
        <Text variant="display" balance className="max-w-[48rem] text-[clamp(2.5rem,1.6rem+3.4vw,4rem)]">
          A design system that feels{" "}
          <span className="text-accent">calm, clear, and human.</span>
        </Text>
        <Text variant="body" tone="muted" balance className="max-w-[42rem] text-lg leading-relaxed">
          The Monospace Design System is a starting point for SaaS and AI-native products — built on
          product patterns, not a catalog of buttons. Friendly to use, fast to ship.
        </Text>
        <div className="flex flex-wrap gap-sm pt-2xs">
          <Link href="/patterns">
            <Button size="lg" iconEnd={ArrowRight}>
              Explore patterns
            </Button>
          </Link>
          <Link href="/components">
            <Button size="lg" variant="secondary">
              View components
            </Button>
          </Link>
        </div>
      </section>

      {/* Principles */}
      <section className="flex flex-col gap-lg">
        <SectionHeading eyebrow="Principles" title="Five ideas, everywhere" />
        <div className="grid grid-cols-2 gap-sm md:grid-cols-3 lg:grid-cols-5">
          {principles.map(({ name, icon: PrincipleIcon, blurb }) => (
            <Card key={name} className="flex flex-col gap-sm">
              <span className="flex h-10 w-10 items-center justify-center rounded-md bg-accent-subtle">
                <PrincipleIcon width={20} height={20} strokeWidth={1.75} className="text-accent" aria-hidden />
              </span>
              <Text variant="body" weight="semibold">
                {name}
              </Text>
              <Text variant="caption" tone="muted" className="leading-relaxed">
                {blurb}
              </Text>
            </Card>
          ))}
        </div>
      </section>

      {/* Pillars */}
      <section className="flex flex-col gap-lg">
        <SectionHeading eyebrow="Explore" title="Three layers, one voice" />
        <div className="grid gap-sm md:grid-cols-3">
          {pillars.map(({ href, label, title, blurb, icon: PillarIcon }) => (
            <Link key={href} href={href} className="group">
              <Card interactive className="flex h-full flex-col gap-md">
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-surface-2">
                    <PillarIcon width={22} height={22} strokeWidth={1.75} className="text-accent" aria-hidden />
                  </span>
                  <ArrowRight
                    width={18}
                    height={18}
                    strokeWidth={1.75}
                    className="text-subtle transition-transform duration-[var(--motion-base)] group-hover:translate-x-1 group-hover:text-accent"
                    aria-hidden
                  />
                </div>
                <div className="flex flex-col gap-2xs">
                  <Text variant="label" tone="subtle">
                    {label}
                  </Text>
                  <Card.Title>{title}</Card.Title>
                  <Text variant="body" tone="muted" className="text-[0.9375rem] leading-relaxed">
                    {blurb}
                  </Text>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      {/* Token snapshot */}
      <section className="flex flex-col gap-lg">
        <SectionHeading eyebrow="Foundations" title="Tokens at a glance" />
        <div className="grid gap-sm sm:grid-cols-2">
          <Card className="flex flex-col gap-md">
            <Text variant="label" tone="subtle">
              Spacing scale
            </Text>
            <div className="flex items-end gap-2xs">
              {Object.entries(spacing).map(([name, value]) => (
                <div key={name} className="flex flex-col items-center gap-2xs">
                  <span
                    className="rounded-sm bg-accent/70"
                    style={{ width: 12, height: value }}
                    aria-hidden
                  />
                  <span className="font-mono text-[0.625rem] text-subtle">{value}</span>
                </div>
              ))}
            </div>
          </Card>
          <Card className="flex flex-col gap-md">
            <Text variant="label" tone="subtle">
              Radius scale
            </Text>
            <div className="flex flex-wrap items-center gap-md">
              {Object.entries(radius)
                .filter(([name]) => name !== "full")
                .map(([name, value]) => (
                  <div key={name} className="flex flex-col items-center gap-2xs">
                    <span
                      className="h-12 w-12 border-2 border-accent/60 bg-accent-subtle"
                      style={{ borderRadius: value }}
                      aria-hidden
                    />
                    <span className="font-mono text-[0.625rem] text-subtle">{value}</span>
                  </div>
                ))}
            </div>
          </Card>
        </div>
        <Link href="/tokens" className="self-start">
          <Button variant="ghost" iconEnd={ArrowRight}>
            See all tokens
          </Button>
        </Link>
      </section>

      {/* Patterns preview */}
      <section className="flex flex-col gap-lg">
        <SectionHeading eyebrow="Patterns" title="Where it all comes together" />
        <div className="grid gap-sm sm:grid-cols-2 lg:grid-cols-3">
          {patterns.map((pattern) => (
            <Link key={pattern.slug} href={`/patterns#${pattern.slug}`}>
              <Card interactive className="flex h-full flex-col gap-sm">
                <div className="flex items-center gap-xs">
                  <Sparkles width={15} height={15} strokeWidth={1.75} className="text-accent" aria-hidden />
                  <Text variant="body" weight="semibold" className="text-[0.9375rem]">
                    {pattern.name}
                  </Text>
                </div>
                <Text variant="caption" tone="muted" className="flex-1 leading-relaxed">
                  {pattern.description}
                </Text>
                <div className="flex flex-wrap gap-2xs pt-2xs">
                  {pattern.principles.map((p) => (
                    <Badge key={p}>{p}</Badge>
                  ))}
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </Stack>
  );
}

function SectionHeading({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div className="flex flex-col gap-2xs">
      <Text variant="label" tone="accent">
        {eyebrow}
      </Text>
      <Text variant="heading" as="h2" className="text-2xl">
        {title}
      </Text>
    </div>
  );
}
