"use client";

import { type ReactElement, type ReactNode } from "react";
import { Dialog } from "@base-ui-components/react/dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

type Side = "bottom" | "right";

export interface SheetProps {
  /** Controlled open state. */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Element that opens the sheet. Rendered as the Dialog trigger. */
  trigger?: ReactElement<Record<string, unknown>>;
  title: string;
  description?: string;
  /** Which edge the sheet slides from. Bottom is the mobile default. */
  side?: Side;
  /** Sticky footer area, typically for actions. */
  footer?: ReactNode;
  children?: ReactNode;
}

const panelBySide: Record<Side, string> = {
  bottom:
    "inset-x-0 bottom-0 w-full max-h-[88vh] rounded-t-xl " +
    "data-[starting-style]:translate-y-full data-[ending-style]:translate-y-full",
  right:
    "inset-y-0 right-0 h-full w-full max-w-[28rem] rounded-l-xl " +
    "data-[starting-style]:translate-x-full data-[ending-style]:translate-x-full",
};

/**
 * Sheet — a focused overlay that slides in from an edge.
 *
 * Built on Base UI's Dialog for focus trapping, scroll locking, and
 * escape handling. Defaults to a bottom sheet — the calm, thumb-friendly
 * pattern for mobile — and can switch to a right-hand drawer on larger
 * screens. Honours reduced-motion via the global stylesheet.
 */
export function Sheet({
  open,
  onOpenChange,
  trigger,
  title,
  description,
  side = "bottom",
  footer,
  children,
}: SheetProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      {trigger && <Dialog.Trigger render={trigger} />}
      <Dialog.Portal>
        <Dialog.Backdrop
          className={cn(
            "fixed inset-0 z-40 bg-black/30 backdrop-blur-[2px]",
            "transition-opacity duration-[var(--motion-slow)] ease-[var(--ease-out)]",
            "data-[starting-style]:opacity-0 data-[ending-style]:opacity-0",
          )}
        />
        <Dialog.Popup
          className={cn(
            "fixed z-50 flex flex-col bg-surface shadow-lg outline-none",
            "transition-transform duration-[var(--motion-slow)] ease-[var(--ease-out)]",
            panelBySide[side],
          )}
        >
          {side === "bottom" && (
            <div className="flex justify-center pt-sm" aria-hidden>
              <span className="h-1 w-9 rounded-full bg-border-strong" />
            </div>
          )}
          <div className="flex items-start justify-between gap-md p-lg pb-sm">
            <div className="flex flex-col gap-2xs">
              <Dialog.Title className="font-sans text-[length:var(--text-heading-size)] font-semibold tracking-[var(--text-heading-tracking)] text-text">
                {title}
              </Dialog.Title>
              {description && (
                <Dialog.Description className="font-sans text-[0.9375rem] text-muted">
                  {description}
                </Dialog.Description>
              )}
            </div>
            <Dialog.Close
              className="-mr-1 -mt-1 flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mds-focus)]"
              aria-label="Close"
            >
              <X width={18} height={18} strokeWidth={1.75} aria-hidden />
            </Dialog.Close>
          </div>
          <div className="scrollbar-calm flex-1 overflow-y-auto px-lg pb-lg">{children}</div>
          {footer && (
            <div className="border-t border-border bg-surface p-lg pt-md">{footer}</div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
