import { type LucideIcon } from "lucide-react";
import { forwardRef } from "react";
import { cn } from "@/lib/cn";

type IconSize = "sm" | "md" | "lg";
type IconTone = "default" | "muted" | "subtle" | "accent" | "success" | "warning" | "danger";

export interface IconProps {
  /** Any Lucide icon component, e.g. `Search` from `lucide-react`. */
  icon: LucideIcon;
  size?: IconSize;
  tone?: IconTone;
  className?: string;
  /**
   * Accessible label. When omitted the icon is hidden from assistive
   * tech (decorative). Provide a label when the icon stands alone.
   */
  label?: string;
}

const sizePx: Record<IconSize, number> = {
  sm: 16,
  md: 20,
  lg: 24,
};

const toneClass: Record<IconTone, string> = {
  default: "text-text",
  muted: "text-muted",
  subtle: "text-subtle",
  accent: "text-accent",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
};

/**
 * Icon — a calibrated wrapper around Lucide.
 *
 * Locks stroke width and sizing so icons feel consistent across the
 * system, and handles the aria semantics: decorative by default, labelled
 * when standalone.
 */
export const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
  { icon: Glyph, size = "md", tone = "default", label, className },
  ref,
) {
  return (
    <Glyph
      ref={ref}
      width={sizePx[size]}
      height={sizePx[size]}
      strokeWidth={1.75}
      className={cn("shrink-0", toneClass[tone], className)}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
    />
  );
});
