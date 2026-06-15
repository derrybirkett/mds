import { type ElementType, type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

export type TextVariant = "display" | "heading" | "body" | "label" | "caption";
type Tone = "default" | "muted" | "subtle" | "accent" | "success" | "warning" | "danger";
type Weight = "regular" | "medium" | "semibold";

export interface TextProps extends HTMLAttributes<HTMLElement> {
  /** Typographic role. `label` is the monospace MDS signature. */
  variant?: TextVariant;
  tone?: Tone;
  weight?: Weight;
  /** Truncate to a single line with an ellipsis. */
  truncate?: boolean;
  /** Balance wrapping for short, title-like text. */
  balance?: boolean;
  as?: ElementType;
}

const variantClass: Record<TextVariant, string> = {
  display:
    "font-sans text-[length:var(--text-display-size)] leading-[var(--text-display-line)] font-semibold tracking-[var(--text-display-tracking)]",
  heading:
    "font-sans text-[length:var(--text-heading-size)] leading-[var(--text-heading-line)] font-semibold tracking-[var(--text-heading-tracking)]",
  body: "font-sans text-[length:var(--text-body-size)] leading-[var(--text-body-line)]",
  label:
    "font-mono text-[length:var(--text-label-size)] leading-[var(--text-label-line)] font-medium tracking-[var(--text-label-tracking)] uppercase",
  caption:
    "font-sans text-[length:var(--text-caption-size)] leading-[var(--text-caption-line)]",
};

const toneClass: Record<Tone, string> = {
  default: "text-text",
  muted: "text-muted",
  subtle: "text-subtle",
  accent: "text-accent",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
};

const weightClass: Record<Weight, string> = {
  regular: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
};

const defaultElement: Record<TextVariant, ElementType> = {
  display: "h1",
  heading: "h2",
  body: "p",
  label: "span",
  caption: "p",
};

/**
 * Text — the single entry point for typography.
 *
 * Choosing a `variant` applies the matching role from the type scale and
 * the right font family (mono for labels, sans elsewhere). This keeps the
 * hierarchy consistent and the voice calm.
 */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { variant = "body", tone = "default", weight, truncate, balance, as, className, ...props },
  ref,
) {
  const Component = (as ?? defaultElement[variant]) as ElementType;
  return (
    <Component
      ref={ref}
      className={cn(
        variantClass[variant],
        toneClass[tone],
        weight && weightClass[weight],
        truncate && "truncate",
        balance && "text-balance",
        className,
      )}
      {...props}
    />
  );
});
