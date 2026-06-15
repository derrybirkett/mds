"use client";

import { type CSSProperties, type ReactNode, useId, useState } from "react";
import { cn } from "@/lib/cn";

/* ------------------------------------------------------------------ *
 * Pattern-level building blocks.
 *
 * These are small, composition-only helpers used by the product
 * patterns. They live here (not in core components) to keep the core
 * surface area focused — patterns are free to assemble richer pieces.
 * ------------------------------------------------------------------ */

const AVATAR_COLORS = [
  "bg-[#e9a23b]",
  "bg-[#5a9e7a]",
  "bg-[#6d83e0]",
  "bg-[#d27a6b]",
  "bg-[#b07cc6]",
] as const;

export function Avatar({
  name,
  size = "md",
}: {
  name: string;
  size?: "sm" | "md" | "lg";
}) {
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  const colorIndex = name.charCodeAt(0) % AVATAR_COLORS.length;
  const sizes = {
    sm: "h-8 w-8 text-[0.75rem]",
    md: "h-10 w-10 text-[0.875rem]",
    lg: "h-20 w-20 text-2xl",
  } as const;
  return (
    <span
      aria-hidden
      className={cn(
        "flex shrink-0 items-center justify-center rounded-full font-medium text-white",
        AVATAR_COLORS[colorIndex],
        sizes[size],
      )}
    >
      {initials}
    </span>
  );
}

type BadgeTone = "neutral" | "accent" | "success" | "warning" | "danger";

export function Badge({ tone = "neutral", children }: { tone?: BadgeTone; children: ReactNode }) {
  const tones: Record<BadgeTone, string> = {
    neutral: "bg-surface-2 text-muted",
    accent: "bg-accent-subtle text-accent",
    success: "bg-success/12 text-success",
    warning: "bg-warning/15 text-warning",
    danger: "bg-danger/12 text-danger",
  };
  return (
    <span
      className={cn(
        "inline-flex w-fit items-center rounded-full px-2 py-0.5 font-mono text-[0.6875rem] font-medium uppercase tracking-[0.06em]",
        tones[tone],
      )}
    >
      {children}
    </span>
  );
}

export function Toggle({
  defaultChecked = false,
  label,
}: {
  defaultChecked?: boolean;
  label: string;
}) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => setOn((v) => !v)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full transition-colors duration-[var(--motion-base)] ease-[var(--ease-out)]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mds-focus)]",
        on ? "bg-accent" : "bg-border-strong",
      )}
    >
      <span
        className={cn(
          "absolute top-1 h-5 w-5 rounded-full bg-white shadow-sm transition-transform duration-[var(--motion-base)] ease-[var(--ease-out)]",
          on ? "translate-x-6" : "translate-x-1",
        )}
      />
    </button>
  );
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
}) {
  const groupId = useId();
  return (
    <div
      role="tablist"
      aria-label="View"
      className="inline-flex items-center gap-0.5 rounded-full bg-surface-2 p-0.5"
    >
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            role="tab"
            id={`${groupId}-${option.value}`}
            aria-selected={active}
            onClick={() => onChange(option.value)}
            className={cn(
              "rounded-full px-sm py-1.5 font-sans text-[0.8125rem] font-medium transition-colors duration-[var(--motion-fast)]",
              active ? "bg-surface text-text shadow-xs" : "text-muted hover:text-text",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

export function Skeleton({
  className,
  style,
}: {
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <span
      aria-hidden
      style={style}
      className={cn("block animate-pulse rounded-md bg-border-strong/40", className)}
    />
  );
}

/** A grouped list container — iOS-style inset rows on a soft surface. */
export function ListGroup({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="flex flex-col gap-xs">
      {label && (
        <span className="px-md font-mono text-[0.6875rem] font-medium uppercase tracking-[0.08em] text-subtle">
          {label}
        </span>
      )}
      <div className="divide-y divide-border overflow-hidden rounded-lg bg-surface shadow-sm">
        {children}
      </div>
    </div>
  );
}

export function Row({
  children,
  onClick,
}: {
  children: ReactNode;
  onClick?: () => void;
}) {
  const className =
    "flex w-full items-center gap-md px-md py-3 text-left transition-colors duration-[var(--motion-fast)]";
  if (onClick) {
    return (
      <button type="button" onClick={onClick} className={cn(className, "hover:bg-surface-2")}>
        {children}
      </button>
    );
  }
  return <div className={className}>{children}</div>;
}
