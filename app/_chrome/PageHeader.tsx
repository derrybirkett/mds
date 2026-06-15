import { Text } from "@/components/Text";
import { Stack } from "@/components/Stack";

/**
 * PageHeader — the consistent intro block for each docs page.
 *
 * A monospace eyebrow, a display title, and a calm lead paragraph. Keeps
 * the voice and rhythm identical across Overview, Tokens, Components, and
 * Patterns.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <Stack gap="sm" className="max-w-[42rem] pb-xl pt-md">
      <Text variant="label" tone="accent">
        {eyebrow}
      </Text>
      <Text variant="display" balance>
        {title}
      </Text>
      <Text variant="body" tone="muted" className="text-lg leading-relaxed">
        {description}
      </Text>
    </Stack>
  );
}
