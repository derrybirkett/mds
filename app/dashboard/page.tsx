import type { Metadata } from "next";
import { PageHeader } from "@/app/_chrome/PageHeader";
import { DashboardTemplate } from "@/patterns/DashboardTemplate";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "A job-board dashboard template — app bar, account menu, filter, sort, and offer cards.",
};

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Template"
        title="Dashboard"
        description="A complete app surface: product mark and account menu in the bar, a live filter and sort menu, and a responsive grid of job offers. Everything's interactive — type to filter, open the avatar menu, save a role."
      />

      {/* App-window frame for the template */}
      <div className="overflow-hidden rounded-xl shadow-lg ring-1 ring-border">
        <div className="flex items-center gap-1.5 border-b border-border bg-surface-2 px-md py-2.5">
          <span className="h-3 w-3 rounded-full bg-border-strong" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-border-strong" aria-hidden />
          <span className="h-3 w-3 rounded-full bg-border-strong" aria-hidden />
          <span className="ml-2 font-mono text-[0.6875rem] text-subtle">app.monospace.careers</span>
        </div>
        <DashboardTemplate />
      </div>
    </div>
  );
}
