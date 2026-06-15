import { type HTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/cn";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** Adds hover elevation + cursor for clickable cards. */
  interactive?: boolean;
  /** Remove inner padding when you need edge-to-edge media. */
  flush?: boolean;
}

/**
 * Card — a structured content surface.
 *
 * The default card is soft and borderless, leaning on a hairline shadow
 * for separation. `interactive` adds a gentle lift on hover for tappable
 * rows and grid tiles. Compose with the Card.* parts for consistent
 * internal rhythm.
 */
const CardRoot = forwardRef<HTMLDivElement, CardProps>(function Card(
  { interactive = false, flush = false, className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        "bg-surface rounded-lg shadow-sm",
        !flush && "p-lg",
        interactive &&
          "cursor-pointer transition-[transform,box-shadow] duration-[var(--motion-base)] ease-[var(--ease-out)] hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 active:shadow-sm",
        className,
      )}
      {...props}
    />
  );
});

function CardHeader({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex flex-col gap-2xs", className)} {...props} />;
}

function CardTitle({ className, ...props }: HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "font-sans text-[length:var(--text-heading-size)] leading-[var(--text-heading-line)] font-semibold tracking-[var(--text-heading-tracking)] text-text",
        className,
      )}
      {...props}
    />
  );
}

function CardDescription({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("font-sans text-[0.9375rem] leading-relaxed text-muted", className)} {...props} />;
}

function CardBody({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("font-sans text-text", className)} {...props} />;
}

function CardFooter({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("flex items-center gap-sm", className)} {...props} />;
}

export const Card = Object.assign(CardRoot, {
  Header: CardHeader,
  Title: CardTitle,
  Description: CardDescription,
  Body: CardBody,
  Footer: CardFooter,
});
