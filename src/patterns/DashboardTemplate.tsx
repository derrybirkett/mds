"use client";

import { useMemo, useState } from "react";
import { Menu } from "@base-ui-components/react/menu";
import {
  ArrowUpDown,
  Bookmark,
  Briefcase,
  Check,
  ChevronDown,
  Clock,
  LogOut,
  MapPin,
  Search,
  User,
} from "lucide-react";
import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { Text } from "@/components/Text";
import { cn } from "@/lib/cn";
import { Avatar, Badge } from "./_ui";

type JobType = "Full-time" | "Contract" | "Part-time";

interface Job {
  id: string;
  role: string;
  company: string;
  location: string;
  salary: string;
  salaryValue: number;
  type: JobType;
  posted: string;
  postedDays: number;
  tags: string[];
}

const jobs: Job[] = [
  {
    id: "1",
    role: "Senior Product Designer",
    company: "Northwind",
    location: "Remote · EU",
    salary: "€85–110k",
    salaryValue: 110,
    type: "Full-time",
    posted: "2d ago",
    postedDays: 2,
    tags: ["Design systems", "Figma", "Mobile"],
  },
  {
    id: "2",
    role: "Frontend Engineer",
    company: "Tide Labs",
    location: "Lisbon · Hybrid",
    salary: "€70–95k",
    salaryValue: 95,
    type: "Full-time",
    posted: "5h ago",
    postedDays: 0,
    tags: ["React", "TypeScript", "Tailwind"],
  },
  {
    id: "3",
    role: "Design Engineer",
    company: "Aurora",
    location: "Remote · Global",
    salary: "$120–150k",
    salaryValue: 150,
    type: "Contract",
    posted: "1d ago",
    postedDays: 1,
    tags: ["Motion", "Prototyping", "Next.js"],
  },
  {
    id: "4",
    role: "Product Manager, AI",
    company: "Field",
    location: "Berlin · On-site",
    salary: "€90–120k",
    salaryValue: 120,
    type: "Full-time",
    posted: "3d ago",
    postedDays: 3,
    tags: ["LLMs", "Roadmap", "0→1"],
  },
  {
    id: "5",
    role: "UX Researcher",
    company: "Northwind",
    location: "Remote · EU",
    salary: "€60–80k",
    salaryValue: 80,
    type: "Part-time",
    posted: "6d ago",
    postedDays: 6,
    tags: ["Interviews", "Synthesis"],
  },
  {
    id: "6",
    role: "Staff iOS Engineer",
    company: "Cadence",
    location: "Remote · Americas",
    salary: "$160–200k",
    salaryValue: 200,
    type: "Full-time",
    posted: "4h ago",
    postedDays: 0,
    tags: ["Swift", "SwiftUI", "Native"],
  },
];

const sortOptions = [
  { id: "newest", label: "Newest first" },
  { id: "salary", label: "Highest salary" },
  { id: "company", label: "Company A–Z" },
] as const;

type SortId = (typeof sortOptions)[number]["id"];

const typeTone: Record<JobType, "accent" | "success" | "warning"> = {
  "Full-time": "accent",
  Contract: "warning",
  "Part-time": "success",
};

/**
 * Dashboard Template — a complete, self-contained app surface.
 *
 * An app-bar with the product mark on the left and an account menu on the
 * right (Base UI Menu → Profile / Logout), then a job board: a live text
 * filter, a sort menu, and a responsive grid of offer cards. Placeholder
 * content throughout; swap in real data and handlers.
 */
export function DashboardTemplate() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortId>("newest");
  const [saved, setSaved] = useState<Set<string>>(new Set());

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = jobs.filter(
      (job) =>
        !q ||
        job.role.toLowerCase().includes(q) ||
        job.company.toLowerCase().includes(q) ||
        job.tags.some((tag) => tag.toLowerCase().includes(q)),
    );
    const sorted = [...filtered];
    if (sort === "newest") sorted.sort((a, b) => a.postedDays - b.postedDays);
    if (sort === "salary") sorted.sort((a, b) => b.salaryValue - a.salaryValue);
    if (sort === "company") sorted.sort((a, b) => a.company.localeCompare(b.company));
    return sorted;
  }, [query, sort]);

  const toggleSave = (id: string) =>
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const activeSort = sortOptions.find((option) => option.id === sort) ?? sortOptions[0];

  return (
    <div className="flex min-h-[640px] flex-col bg-bg">
      {/* App bar */}
      <header className="sticky top-0 z-20 flex items-center justify-between gap-md border-b border-border bg-bg/85 px-md py-3 backdrop-blur-md sm:px-lg">
        <div className="flex items-center gap-sm">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent font-mono text-[0.875rem] font-medium text-accent-contrast">
            M
          </span>
          <Text variant="body" weight="semibold" className="hidden sm:block">
            Monospace Careers
          </Text>
        </div>

        {/* Account menu */}
        <Menu.Root>
          <Menu.Trigger
            className="flex items-center gap-xs rounded-full p-1 pr-2 text-left transition-colors hover:bg-surface-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mds-focus)] data-[popup-open]:bg-surface-2"
            aria-label="Account menu"
          >
            <Avatar name="Mara Chen" size="sm" />
            <ChevronDown width={16} height={16} strokeWidth={1.75} className="text-subtle" aria-hidden />
          </Menu.Trigger>
          <Menu.Portal>
            <Menu.Positioner side="bottom" align="end" sideOffset={8} className="z-50">
              <Menu.Popup
                className={cn(
                  "w-56 origin-[var(--transform-origin)] overflow-hidden rounded-lg bg-surface p-1.5 shadow-lg ring-1 ring-border outline-none",
                  "transition-[transform,opacity] duration-[var(--motion-base)] ease-[var(--ease-out)]",
                  "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
                  "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
                )}
              >
                <div className="flex items-center gap-sm px-2 py-2">
                  <Avatar name="Mara Chen" />
                  <div className="flex min-w-0 flex-col">
                    <Text variant="body" weight="medium" truncate className="text-[0.875rem]">
                      Mara Chen
                    </Text>
                    <Text variant="caption" tone="subtle" truncate>
                      mara@studio.co
                    </Text>
                  </div>
                </div>
                <div className="my-1 h-px bg-border" />
                <Menu.Item className="flex cursor-pointer items-center gap-sm rounded-md px-2 py-2 text-[0.9375rem] text-text outline-none data-[highlighted]:bg-surface-2">
                  <User width={18} height={18} strokeWidth={1.75} className="text-muted" aria-hidden />
                  Profile
                </Menu.Item>
                <Menu.Item className="flex cursor-pointer items-center gap-sm rounded-md px-2 py-2 text-[0.9375rem] text-danger outline-none data-[highlighted]:bg-danger/10">
                  <LogOut width={18} height={18} strokeWidth={1.75} aria-hidden />
                  Logout
                </Menu.Item>
              </Menu.Popup>
            </Menu.Positioner>
          </Menu.Portal>
        </Menu.Root>
      </header>

      {/* Body */}
      <div className="mx-auto w-full max-w-[48rem] flex-1 px-md py-lg sm:px-lg">
        {/* Title + toolbar */}
        <div className="flex flex-col gap-md pb-lg">
          <div className="flex items-center gap-sm">
            <Briefcase width={22} height={22} strokeWidth={1.75} className="text-accent" aria-hidden />
            <Text variant="heading" as="h1" className="flex-1 text-2xl">
              Job offers
            </Text>
            <Badge>{visible.length} open</Badge>
          </div>

          <div className="flex items-center gap-sm">
            <div className="flex-1">
              <Input
                iconStart={Search}
                placeholder="Filter by role, company, or skill"
                aria-label="Filter jobs"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            {/* Sort menu */}
            <Menu.Root>
              <Menu.Trigger
                className="flex h-11 items-center gap-xs rounded-md bg-surface-2 px-sm font-sans text-[0.875rem] text-muted ring-1 ring-inset ring-border transition-colors hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mds-focus)] data-[popup-open]:ring-accent"
                aria-label="Sort jobs"
              >
                <ArrowUpDown width={18} height={18} strokeWidth={1.75} aria-hidden />
                <span className="hidden sm:inline">{activeSort.label}</span>
              </Menu.Trigger>
              <Menu.Portal>
                <Menu.Positioner side="bottom" align="end" sideOffset={8} className="z-50">
                  <Menu.Popup
                    className={cn(
                      "w-48 origin-[var(--transform-origin)] overflow-hidden rounded-lg bg-surface p-1.5 shadow-lg ring-1 ring-border outline-none",
                      "transition-[transform,opacity] duration-[var(--motion-base)] ease-[var(--ease-out)]",
                      "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
                      "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
                    )}
                  >
                    {sortOptions.map((option) => (
                      <Menu.Item
                        key={option.id}
                        onClick={() => setSort(option.id)}
                        className="flex cursor-pointer items-center gap-sm rounded-md px-2 py-2 text-[0.9375rem] text-text outline-none data-[highlighted]:bg-surface-2"
                      >
                        <span className="flex w-4 justify-center">
                          {sort === option.id && (
                            <Check width={16} height={16} strokeWidth={2} className="text-accent" aria-hidden />
                          )}
                        </span>
                        {option.label}
                      </Menu.Item>
                    ))}
                  </Menu.Popup>
                </Menu.Positioner>
              </Menu.Portal>
            </Menu.Root>
          </div>
        </div>

        {/* Job cards */}
        {visible.length > 0 ? (
          <ul className="grid gap-sm sm:grid-cols-2">
            {visible.map((job) => {
              const isSaved = saved.has(job.id);
              return (
                <li key={job.id}>
                  <article className="flex h-full flex-col gap-md rounded-lg bg-surface p-md shadow-sm transition-shadow duration-[var(--motion-base)] hover:shadow-md">
                    <div className="flex items-start gap-sm">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-surface-2 font-mono text-[0.875rem] font-medium text-muted">
                        {job.company[0]}
                      </span>
                      <div className="min-w-0 flex-1">
                        <Text variant="body" weight="semibold" truncate className="text-[0.9375rem]">
                          {job.role}
                        </Text>
                        <Text variant="caption" tone="muted" truncate>
                          {job.company}
                        </Text>
                      </div>
                      <button
                        type="button"
                        onClick={() => toggleSave(job.id)}
                        aria-pressed={isSaved}
                        aria-label={isSaved ? "Remove bookmark" : "Save job"}
                        className={cn(
                          "flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors",
                          isSaved ? "text-accent" : "text-subtle hover:bg-surface-2 hover:text-text",
                        )}
                      >
                        <Bookmark
                          width={18}
                          height={18}
                          strokeWidth={1.75}
                          fill={isSaved ? "currentColor" : "none"}
                          aria-hidden
                        />
                      </button>
                    </div>

                    <div className="flex flex-wrap items-center gap-x-md gap-y-1">
                      <span className="flex items-center gap-1.5">
                        <MapPin width={14} height={14} strokeWidth={1.75} className="text-subtle" aria-hidden />
                        <Text variant="caption" tone="muted">
                          {job.location}
                        </Text>
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock width={14} height={14} strokeWidth={1.75} className="text-subtle" aria-hidden />
                        <Text variant="caption" tone="muted">
                          {job.posted}
                        </Text>
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2xs">
                      <Badge tone={typeTone[job.type]}>{job.type}</Badge>
                      {job.tags.map((tag) => (
                        <Badge key={tag}>{tag}</Badge>
                      ))}
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-sm pt-2xs">
                      <Text variant="body" weight="medium" className="text-[0.9375rem]">
                        {job.salary}
                      </Text>
                      <Button size="sm">Apply</Button>
                    </div>
                  </article>
                </li>
              );
            })}
          </ul>
        ) : (
          <div className="flex flex-col items-center gap-xs rounded-lg bg-surface py-2xl text-center shadow-sm">
            <Text variant="body" weight="medium">
              No offers match “{query}”
            </Text>
            <Text variant="caption" tone="subtle">
              Try a different role, company, or skill.
            </Text>
            <Button variant="ghost" size="sm" onClick={() => setQuery("")} className="mt-xs">
              Clear filter
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
