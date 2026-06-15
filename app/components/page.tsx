import type { Metadata } from "next";
import { PageHeader } from "@/app/_chrome/PageHeader";
import { ComponentsGallery } from "./ComponentsGallery";

export const metadata: Metadata = {
  title: "Components",
  description: "Eight calm, accessible primitives — Text, Icon, Button, Input, Card, Sheet, Surface, Stack.",
};

export default function ComponentsPage() {
  return (
    <div>
      <PageHeader
        eyebrow="Building blocks"
        title="Components"
        description="Eight primitives, deliberately few. Each supports dark mode, works mobile-first, is keyboard accessible, and is typed end to end. Compose them into patterns."
      />
      <ComponentsGallery />
    </div>
  );
}
