import { type ElementType, type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";
import type { SpacingToken } from "@/tokens/tokens";

type Direction = "row" | "col";
type Align = "start" | "center" | "end" | "stretch" | "baseline";
type Justify = "start" | "center" | "end" | "between" | "around";

export interface StackProps extends HTMLAttributes<HTMLElement> {
  /** Layout axis. Defaults to vertical — the calm default. */
  direction?: Direction;
  /** Gap between children, drawn from the spacing scale. */
  gap?: SpacingToken;
  align?: Align;
  justify?: Justify;
  /** Allow children to wrap onto new lines. */
  wrap?: boolean;
  /** Render as a different element (e.g. "ul", "section"). */
  as?: ElementType;
}

const gapClass: Record<SpacingToken, string> = {
  "2xs": "gap-2xs",
  xs: "gap-xs",
  sm: "gap-sm",
  md: "gap-md",
  lg: "gap-lg",
  xl: "gap-xl",
  "2xl": "gap-2xl",
  "3xl": "gap-3xl",
};

const alignClass: Record<Align, string> = {
  start: "items-start",
  center: "items-center",
  end: "items-end",
  stretch: "items-stretch",
  baseline: "items-baseline",
};

const justifyClass: Record<Justify, string> = {
  start: "justify-start",
  center: "justify-center",
  end: "justify-end",
  between: "justify-between",
  around: "justify-around",
};

/**
 * Stack — the foundational layout primitive.
 *
 * One axis, one gap, sensible alignment. Most MDS layouts are nested
 * Stacks, which keeps spacing rhythm consistent and removes the need
 * for ad-hoc margins.
 */
export const Stack = forwardRef<HTMLElement, StackProps>(function Stack(
  {
    direction = "col",
    gap = "md",
    align,
    justify,
    wrap = false,
    as,
    className,
    ...props
  },
  ref,
) {
  const Component = (as ?? "div") as ElementType;
  return (
    <Component
      ref={ref}
      className={cn(
        "flex",
        direction === "col" ? "flex-col" : "flex-row",
        gapClass[gap],
        align && alignClass[align],
        justify && justifyClass[justify],
        wrap && "flex-wrap",
        className,
      )}
      {...props}
    />
  );
});
