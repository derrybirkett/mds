"use client";

import { type ReactNode, useState } from "react";
import { ArrowRight, Bell, Check, Heart, Mail, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/Button";
import { Card } from "@/components/Card";
import { Icon } from "@/components/Icon";
import { Input } from "@/components/Input";
import { Sheet } from "@/components/Sheet";
import { Stack } from "@/components/Stack";
import { Surface } from "@/components/Surface";
import { Text } from "@/components/Text";

/**
 * A consistent frame for each component demo: a title, a one-line note,
 * the live example on a calm inset, and the import path.
 */
function Spec({
  name,
  summary,
  importPath,
  children,
}: {
  name: string;
  summary: string;
  importPath: string;
  children: ReactNode;
}) {
  return (
    <Card flush className="overflow-hidden">
      <div className="flex flex-col gap-2xs border-b border-border p-lg pb-md">
        <div className="flex items-center justify-between gap-md">
          <Text variant="heading" as="h2" className="text-xl">
            {name}
          </Text>
          <code className="font-mono text-[0.6875rem] text-subtle">{importPath}</code>
        </div>
        <Text variant="body" tone="muted" className="text-[0.9375rem]">
          {summary}
        </Text>
      </div>
      <div className="flex flex-wrap items-center gap-md bg-surface-2 p-lg">{children}</div>
    </Card>
  );
}

export function ComponentsGallery() {
  const [sheetOpen, setSheetOpen] = useState(false);

  return (
    <Stack gap="lg">
      <Spec
        name="Text"
        summary="The single entry point for typography. Pick a variant; get the right font and scale."
        importPath="@/components/Text"
      >
        <Stack gap="sm">
          <Text variant="display">Display</Text>
          <Text variant="heading">Heading</Text>
          <Text variant="body">Body — comfortable to read at any length.</Text>
          <Text variant="label" tone="subtle">
            Label · monospace
          </Text>
          <Text variant="caption" tone="muted">
            Caption — secondary detail and helper text.
          </Text>
        </Stack>
      </Spec>

      <Spec
        name="Icon"
        summary="A calibrated wrapper around Lucide with locked stroke and three sizes."
        importPath="@/components/Icon"
      >
        <Stack direction="row" gap="lg" align="center">
          <Icon icon={Heart} size="sm" />
          <Icon icon={Bell} size="md" tone="accent" />
          <Icon icon={Mail} size="lg" tone="muted" />
          <Icon icon={Check} size="lg" tone="success" />
        </Stack>
      </Spec>

      <Spec
        name="Button"
        summary="Four variants, three sizes, plus loading and icon slots. Tactile on press."
        importPath="@/components/Button"
      >
        <Button>Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger" iconStart={Trash2}>
          Delete
        </Button>
        <Button iconEnd={ArrowRight}>Continue</Button>
        <Button loading>Saving</Button>
      </Spec>

      <Spec
        name="Input"
        summary="Labelled fields with hints, errors, and an optional leading icon. Fully wired for screen readers."
        importPath="@/components/Input"
      >
        <div className="grid w-full gap-md sm:grid-cols-2">
          <Input label="Email" type="email" placeholder="you@studio.co" iconStart={Mail} hint="We'll never share it." />
          <Input label="Search" placeholder="Find anything" iconStart={Search} />
          <Input label="Workspace" defaultValue="acme" error="That name is taken." />
          <Input label="Disabled" placeholder="Unavailable" disabled />
        </div>
      </Spec>

      <Spec
        name="Card · Surface · Stack"
        summary="Structured content, neutral elevation, and the layout primitive that ties them together."
        importPath="@/components"
      >
        <div className="grid w-full gap-md sm:grid-cols-2">
          <Card interactive className="flex flex-col gap-sm">
            <Card.Header>
              <Card.Title>Interactive card</Card.Title>
              <Card.Description>Lifts gently on hover. Built for tappable rows.</Card.Description>
            </Card.Header>
          </Card>
          <Surface tone="inset" pad="lg" radius="lg" className="flex flex-col gap-sm">
            <Text variant="label" tone="subtle">
              Surface · inset
            </Text>
            <Stack direction="row" gap="xs" wrap>
              <span className="h-8 w-8 rounded-md bg-accent/70" />
              <span className="h-8 w-8 rounded-md bg-accent/50" />
              <span className="h-8 w-8 rounded-md bg-accent/30" />
            </Stack>
          </Surface>
        </div>
      </Spec>

      <Spec
        name="Sheet"
        summary="A focused overlay built on Base UI's Dialog — focus-trapped, scroll-locked, reduced-motion aware."
        importPath="@/components/Sheet"
      >
        <Sheet
          open={sheetOpen}
          onOpenChange={setSheetOpen}
          trigger={<Button variant="secondary">Open bottom sheet</Button>}
          title="Share project"
          description="Anyone with the link can view this project."
          footer={
            <div className="flex w-full gap-sm">
              <Button variant="ghost" fullWidth onClick={() => setSheetOpen(false)}>
                Cancel
              </Button>
              <Button fullWidth iconStart={Check} onClick={() => setSheetOpen(false)}>
                Copy link
              </Button>
            </div>
          }
        >
          <Stack gap="sm">
            <Input label="Link" defaultValue="https://mds.app/p/aurora" readOnly />
            <Text variant="caption" tone="muted">
              Drag down or press Escape to dismiss. Focus returns to the trigger.
            </Text>
          </Stack>
        </Sheet>
      </Spec>
    </Stack>
  );
}
