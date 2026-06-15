"use client";

import { useMemo, useState } from "react";
import { Clock, Search, TrendingUp, X } from "lucide-react";
import { Input } from "@/components/Input";
import { Text } from "@/components/Text";
import { Avatar } from "./_ui";

const recent = ["calm interfaces", "tab bar spacing", "motion tokens"];
const trending = ["AI chat patterns", "empty states", "dark mode contrast"];

const people = [
  { name: "Mara Chen", handle: "@mara", role: "Design systems" },
  { name: "Theo Park", handle: "@theo", role: "Product design" },
  { name: "Ada Singh", handle: "@ada", role: "Engineering" },
  { name: "Leo Marín", handle: "@leo", role: "Platform" },
];

/**
 * Search Screen — instant, forgiving discovery.
 *
 * Empty by default it offers recents and trending so the user is never
 * staring at a blank field. As they type, results filter live and a
 * clear button keeps correction one tap away.
 */
export function SearchScreen() {
  const [query, setQuery] = useState("");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return people.filter(
      (p) => p.name.toLowerCase().includes(q) || p.role.toLowerCase().includes(q),
    );
  }, [query]);

  const hasQuery = query.trim().length > 0;

  return (
    <div className="flex h-full flex-col bg-bg">
      <header className="flex items-center gap-sm border-b border-border px-md py-3">
        <div className="relative flex-1">
          <Input
            iconStart={Search}
            placeholder="Search people and projects"
            aria-label="Search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-subtle hover:bg-surface-2 hover:text-text"
            >
              <X width={16} height={16} strokeWidth={1.75} aria-hidden />
            </button>
          )}
        </div>
      </header>

      <div className="scrollbar-calm flex-1 overflow-y-auto p-md">
        {!hasQuery ? (
          <div className="flex flex-col gap-lg">
            <section className="flex flex-col gap-sm">
              <Text variant="label" tone="subtle">
                Recent
              </Text>
              <div className="flex flex-col">
                {recent.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="flex items-center gap-sm rounded-md px-2 py-2 text-left hover:bg-surface-2"
                  >
                    <Clock width={16} height={16} strokeWidth={1.75} className="text-subtle" aria-hidden />
                    <Text variant="body" className="flex-1 text-[0.9375rem]">
                      {term}
                    </Text>
                  </button>
                ))}
              </div>
            </section>
            <section className="flex flex-col gap-sm">
              <Text variant="label" tone="subtle">
                Trending
              </Text>
              <div className="flex flex-wrap gap-xs">
                {trending.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setQuery(term)}
                    className="flex items-center gap-xs rounded-full bg-surface px-sm py-1.5 shadow-xs hover:bg-surface-2"
                  >
                    <TrendingUp width={14} height={14} strokeWidth={1.75} className="text-accent" aria-hidden />
                    <Text variant="caption" className="text-[0.8125rem]">
                      {term}
                    </Text>
                  </button>
                ))}
              </div>
            </section>
          </div>
        ) : results.length > 0 ? (
          <div className="flex flex-col gap-2xs">
            <Text variant="label" tone="subtle" className="px-2 pb-1">
              {results.length} result{results.length > 1 ? "s" : ""}
            </Text>
            {results.map((person) => (
              <button
                key={person.handle}
                type="button"
                className="flex items-center gap-sm rounded-lg px-2 py-2 text-left hover:bg-surface-2"
              >
                <Avatar name={person.name} />
                <div className="min-w-0 flex-1">
                  <Text variant="body" weight="medium" truncate className="text-[0.9375rem]">
                    {person.name}
                  </Text>
                  <Text variant="caption" tone="subtle" truncate>
                    {person.handle} · {person.role}
                  </Text>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center gap-xs pt-2xl text-center">
            <Text variant="body" weight="medium">
              No matches for “{query}”
            </Text>
            <Text variant="caption" tone="subtle">
              Try a name, a role, or a project.
            </Text>
          </div>
        )}
      </div>
    </div>
  );
}
