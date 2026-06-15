import { type ButtonHTMLAttributes, forwardRef } from "react";
import { type LucideIcon, Loader2 } from "lucide-react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "danger";
type Size = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  /** Optional leading icon. */
  iconStart?: LucideIcon;
  /** Optional trailing icon. */
  iconEnd?: LucideIcon;
  /** Show a spinner and disable interaction. */
  loading?: boolean;
  /** Stretch to fill the container width. */
  fullWidth?: boolean;
}

const base =
  "relative inline-flex items-center justify-center gap-xs font-sans font-medium select-none " +
  "transition-[transform,background-color,color,box-shadow] duration-[var(--motion-fast)] ease-[var(--ease-out)] " +
  "active:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mds-focus)]";

const variantClass: Record<Variant, string> = {
  primary:
    "bg-accent text-accent-contrast shadow-xs hover:bg-accent-hover hover:shadow-sm",
  secondary:
    "bg-surface-2 text-text border border-border hover:border-border-strong hover:bg-surface",
  ghost: "bg-transparent text-text hover:bg-surface-2",
  danger: "bg-danger text-white shadow-xs hover:opacity-90",
};

const sizeClass: Record<Size, string> = {
  sm: "h-9 px-sm text-[0.8125rem] rounded-md",
  md: "h-11 px-md text-[0.9375rem] rounded-md",
  lg: "h-12 px-lg text-base rounded-lg",
};

const iconSize: Record<Size, number> = { sm: 16, md: 18, lg: 20 };

/**
 * Button — the primary action affordance.
 *
 * Tactile by design: a small press-scale gives immediate, friendly
 * feedback, while focus rings stay crisp for keyboard users. Loading
 * swaps the label for a spinner without resizing the button.
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    iconStart: IconStart,
    iconEnd: IconEnd,
    loading = false,
    fullWidth = false,
    disabled,
    className,
    children,
    ...props
  },
  ref,
) {
  const px = iconSize[size];
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(base, variantClass[variant], sizeClass[size], fullWidth && "w-full", className)}
      {...props}
    >
      {loading && (
        <Loader2 width={px} height={px} className="absolute animate-spin" strokeWidth={2} aria-hidden />
      )}
      <span className={cn("inline-flex items-center gap-xs", loading && "invisible")}>
        {IconStart && <IconStart width={px} height={px} strokeWidth={1.75} aria-hidden />}
        {children}
        {IconEnd && <IconEnd width={px} height={px} strokeWidth={1.75} aria-hidden />}
      </span>
    </button>
  );
});
