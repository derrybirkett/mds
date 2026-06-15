import type { Metadata } from "next";
import { Stack } from "@/components/Stack";
import { Text } from "@/components/Text";
import { PageHeader } from "@/app/_chrome/PageHeader";
import { PhoneFrame } from "@/app/_chrome/PhoneFrame";
import { Badge } from "@/patterns/_ui";
import { patterns } from "@/patterns/registry";

export const metadata: Metadata = {
  title: "Patterns",
  description:
    "Nine real product screens — App Shell, Settings, Profile, List + Detail, Search, Command Bar, AI Chat, Empty State, and Loading State.",
};

export default function PatternsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="The point of MDS"
        title="Patterns"
        description="Components are means; patterns are the end. These are real, interactive product screens you can lift into a SaaS or AI-native app. Try them — they're live."
      />

      <Stack gap="3xl">
        {patterns.map(({ slug, name, description, principles, frame, Component }, index) => (
          <section
            key={slug}
            id={slug}
            className="scroll-mt-20 grid items-center gap-xl lg:grid-cols-2"
          >
            <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
              <Stack gap="sm" className="max-w-[28rem]">
                <div className="flex items-center gap-sm">
                  <span className="font-mono text-[0.8125rem] text-subtle">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <Text variant="heading" as="h2" className="text-2xl">
                  {name}
                </Text>
                <Text variant="body" tone="muted" className="leading-relaxed">
                  {description}
                </Text>
                <div className="flex flex-wrap gap-2xs pt-2xs">
                  {principles.map((principle) => (
                    <Badge key={principle} tone="accent">
                      {principle}
                    </Badge>
                  ))}
                </div>
              </Stack>
            </div>

            <div className={index % 2 === 1 ? "lg:order-1" : undefined}>
              {frame === "device" ? (
                <PhoneFrame>
                  <Component />
                </PhoneFrame>
              ) : (
                <div className="rounded-xl bg-surface-2 p-xl shadow-sm ring-1 ring-border">
                  <Component />
                  <Text variant="caption" tone="subtle" className="mt-md block text-center">
                    Press ⌘K anywhere on this page to open it.
                  </Text>
                </div>
              )}
            </div>
          </section>
        ))}
      </Stack>
    </div>
  );
}
