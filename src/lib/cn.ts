/**
 * `cn` — a tiny class-name joiner.
 *
 * Kept dependency-free on purpose: MDS components author their classes so
 * that order is intentional, so we don't need conflict-resolution merging.
 * Accepts strings, falsy values, and arrays; drops anything falsy.
 */
export type ClassValue = string | number | null | false | undefined | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];

  const walk = (value: ClassValue): void => {
    if (!value && value !== 0) return;
    if (Array.isArray(value)) {
      for (const item of value) walk(item);
      return;
    }
    out.push(String(value));
  };

  for (const input of inputs) walk(input);

  return out.join(" ");
}
