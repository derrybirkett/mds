import { Text } from "@/components/Text";

/**
 * SiteFooter — a quiet sign-off.
 *
 * Restates the values as a monospace ribbon so the personality carries
 * all the way to the bottom of the page.
 */
export function SiteFooter() {
  const values = ["Friendly", "Calm", "Clear", "Fast", "Forgiving"];
  return (
    <footer className="mx-auto w-full max-w-[64rem] px-md pb-2xl pt-lg sm:px-lg">
      <div className="flex flex-col gap-md border-t border-border pt-lg sm:flex-row sm:items-center sm:justify-between">
        <Text variant="caption" tone="subtle">
          Monospace Design System — a starting point, not a rulebook.
        </Text>
        <div className="flex flex-wrap gap-xs">
          {values.map((value) => (
            <Text key={value} variant="label" tone="subtle">
              {value}
            </Text>
          ))}
        </div>
      </div>
    </footer>
  );
}
