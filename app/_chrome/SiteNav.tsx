"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/", label: "Overview" },
  { href: "/tokens", label: "Tokens" },
  { href: "/components", label: "Components" },
  { href: "/patterns", label: "Patterns" },
  { href: "/dashboard", label: "Dashboard" },
] as const;

/**
 * SiteNav — the docs site's top bar.
 *
 * A frosted, sticky header that keeps wayfinding calm and always at hand.
 * The wordmark uses the monospace signature; the active route is marked
 * with a soft accent pill rather than a heavy underline.
 */
export function SiteNav() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-[64rem] items-center justify-between gap-md px-md sm:px-lg">
        <Link href="/" className="group flex items-center gap-xs">
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent font-mono text-[0.8125rem] font-medium text-accent-contrast">
            M
          </span>
          <span className="font-mono text-[0.9375rem] font-medium tracking-tight text-text">
            MDS
          </span>
        </Link>

        <nav className="flex items-center gap-2xs" aria-label="Primary">
          {links.map((link) => {
            const active =
              link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "rounded-full px-sm py-1.5 font-sans text-[0.8125rem] font-medium transition-colors duration-[var(--motion-base)]",
                  active
                    ? "bg-accent-subtle text-accent"
                    : "text-muted hover:bg-surface-2 hover:text-text",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          <span className="mx-1 hidden h-5 w-px bg-border sm:block" />
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
}
