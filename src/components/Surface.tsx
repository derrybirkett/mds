import { type ElementType, type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";
import type { RadiusToken } from "@/tokens/tokens";

type Tone = "base" | "raised" | "inset";
type Pad = "none" | "sm" | "md" | "lg";

export interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  /** Visual elevation tone. `raised` floats above the page. */
  tone?: Tone;
  /** Inner padding from the spacing scale. */
  pad?: Pad;
  radius?: RadiusToken;
  /** Draw a hairline border. Off by default — MDS avoids excess borders. */
  bordered?: boolean;
  as?: ElementType;
}

const toneClass: Record<Tone, string> = {
  base: "bg-surface",
  raised: "bg-surface shadow-md",
  inset: "bg-surface-2",
};

const padClass: Record<Pad, string> = {
  none: "",
  sm: "p-sm",
  md: "p-md",
  lg: "p-lg",
};

const radiusClass: Record<RadiusToken, string> = {
  sm: "rounded-sm",
  md: "rounded-md",
  lg: "rounded-lg",
  xl: "rounded-xl",
  full: "rounded-full",
};

/**
 * Surface — a neutral container that carries elevation and radius.
 *
 * Surface is intentionally unopinionated about layout; compose it with
 * Stack for content. Card is the richer, structured cousin of Surface.
 */
export const Surface = forwardRef<HTMLElement, SurfaceProps>(function Surface(
  { tone = "base", pad = "none", radius = "lg", bordered = false, as, className, ...props },
  ref,
) {
  const Component = (as ?? "div") as ElementType;
  return (
    <Component
      ref={ref}
      className={cn(
        toneClass[tone],
        padClass[pad],
        radiusClass[radius],
        bordered && "border border-border",
        className,
      )}
      {...props}
    />
  );
});
