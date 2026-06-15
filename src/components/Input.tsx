"use client";

import { type InputHTMLAttributes, forwardRef, useId } from "react";
import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  /** Visible field label. Strongly encouraged for accessibility. */
  label?: string;
  /** Helper text shown beneath the field. */
  hint?: string;
  /** Error message. When set, the field shows an invalid state. */
  error?: string;
  /** Optional leading icon inside the field. */
  iconStart?: LucideIcon;
  size?: "md" | "lg";
}

const sizeClass = {
  md: "h-11 text-[0.9375rem]",
  lg: "h-12 text-base",
} as const;

/**
 * Input — a single-line text field.
 *
 * Labels, hints, and errors are wired up with the right `aria` links so
 * screen readers announce them. The resting state is borderless-soft;
 * focus lifts a calm accent ring rather than a hard outline.
 */
export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, iconStart: IconStart, size = "md", className, id, disabled, ...props },
  ref,
) {
  const reactId = useId();
  const inputId = id ?? reactId;
  const hintId = `${inputId}-hint`;
  const errorId = `${inputId}-error`;
  const invalid = Boolean(error);

  return (
    <div className="flex flex-col gap-2xs">
      {label && (
        <label htmlFor={inputId} className="font-sans text-[0.8125rem] font-medium text-text">
          {label}
        </label>
      )}
      <div
        className={cn(
          "group flex items-center gap-xs rounded-md bg-surface-2 px-sm",
          "ring-1 ring-inset transition-[box-shadow,background-color] duration-[var(--motion-fast)]",
          invalid
            ? "ring-danger/60 focus-within:ring-2 focus-within:ring-danger"
            : "ring-border focus-within:bg-surface focus-within:ring-2 focus-within:ring-accent",
          disabled && "opacity-50",
          sizeClass[size],
        )}
      >
        {IconStart && (
          <IconStart
            width={18}
            height={18}
            strokeWidth={1.75}
            className="shrink-0 text-subtle"
            aria-hidden
          />
        )}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          aria-invalid={invalid || undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          className={cn(
            "min-w-0 flex-1 bg-transparent py-0 font-sans text-text outline-none",
            "placeholder:text-subtle",
            className,
          )}
          {...props}
        />
      </div>
      {error ? (
        <p id={errorId} className="font-sans text-[0.8125rem] text-danger">
          {error}
        </p>
      ) : hint ? (
        <p id={hintId} className="font-sans text-[0.8125rem] text-muted">
          {hint}
        </p>
      ) : null}
    </div>
  );
});
