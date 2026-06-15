"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

/**
 * ThemeToggle — a calm switch between light and dark.
 *
 * The icon cross-fades rather than hard-swapping, and the control is a
 * proper button with an accessible label.
 */
export function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="relative flex h-10 w-10 items-center justify-center rounded-full text-muted transition-colors duration-[var(--motion-base)] hover:bg-surface-2 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mds-focus)]"
    >
      <Sun
        width={18}
        height={18}
        strokeWidth={1.75}
        className="absolute transition-all duration-[var(--motion-base)] ease-[var(--ease-out)] data-[on=true]:rotate-0 data-[on=true]:scale-100 data-[on=true]:opacity-100 data-[on=false]:-rotate-90 data-[on=false]:scale-50 data-[on=false]:opacity-0"
        data-on={!isDark}
        aria-hidden
      />
      <Moon
        width={18}
        height={18}
        strokeWidth={1.75}
        className="absolute transition-all duration-[var(--motion-base)] ease-[var(--ease-out)] data-[on=true]:rotate-0 data-[on=true]:scale-100 data-[on=true]:opacity-100 data-[on=false]:rotate-90 data-[on=false]:scale-50 data-[on=false]:opacity-0"
        data-on={isDark}
        aria-hidden
      />
    </button>
  );
}
