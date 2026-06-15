/**
 * Monospace Design System — token source of truth (typed).
 *
 * These objects mirror the CSS custom properties declared in
 * `app/globals.css`. Use them when you need token values in TypeScript
 * (docs tables, charts, animation values) rather than CSS. The CSS vars
 * remain the runtime source; this module keeps types and metadata aligned.
 */

export const spacing = {
  "2xs": 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 24,
  xl: 32,
  "2xl": 48,
  "3xl": 64,
} as const;

export type SpacingToken = keyof typeof spacing;

export const radius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
} as const;

export type RadiusToken = keyof typeof radius;

export const motion = {
  fast: 100,
  base: 200,
  slow: 300,
} as const;

export type MotionToken = keyof typeof motion;

export const easing = {
  out: "cubic-bezier(0.16, 1, 0.3, 1)",
  inOut: "cubic-bezier(0.65, 0, 0.35, 1)",
} as const;

export type EasingToken = keyof typeof easing;

export const shadow = {
  xs: "Hairline lift for resting cards.",
  sm: "Gentle elevation for interactive surfaces.",
  md: "Floating elements — popovers, raised cards.",
  lg: "Overlays and sheets above the page.",
} as const;

export type ShadowToken = keyof typeof shadow;

export type TypographyRole = {
  readonly name: string;
  readonly cssVar: string;
  readonly size: string;
  readonly weight: number;
  readonly tracking: string;
  readonly usage: string;
  readonly mono: boolean;
};

export const typography = {
  display: {
    name: "Display",
    cssVar: "--text-display-size",
    size: "32–48px",
    weight: 600,
    tracking: "-0.025em",
    usage: "Page titles and hero moments. Used sparingly.",
    mono: false,
  },
  heading: {
    name: "Heading",
    cssVar: "--text-heading-size",
    size: "22px",
    weight: 600,
    tracking: "-0.015em",
    usage: "Section titles and card headers.",
    mono: false,
  },
  body: {
    name: "Body",
    cssVar: "--text-body-size",
    size: "16px",
    weight: 400,
    tracking: "0",
    usage: "Default reading text. Comfortable line height.",
    mono: false,
  },
  label: {
    name: "Label",
    cssVar: "--text-label-size",
    size: "12px",
    weight: 500,
    tracking: "0.08em",
    usage: "Monospace eyebrows, tags, and metadata. The MDS signature.",
    mono: true,
  },
  caption: {
    name: "Caption",
    cssVar: "--text-caption-size",
    size: "13px",
    weight: 400,
    tracking: "0",
    usage: "Helper text, timestamps, and secondary detail.",
    mono: false,
  },
} as const satisfies Record<string, TypographyRole>;

export type TypographyToken = keyof typeof typography;

export type ColorToken = {
  readonly name: string;
  readonly cssVar: string;
  readonly role: string;
};

export const colors = [
  { name: "Background", cssVar: "--mds-bg", role: "App canvas" },
  { name: "Surface", cssVar: "--mds-surface", role: "Cards and raised panels" },
  { name: "Surface 2", cssVar: "--mds-surface-2", role: "Nested / inset surfaces" },
  { name: "Text", cssVar: "--mds-text", role: "Primary content" },
  { name: "Muted", cssVar: "--mds-text-muted", role: "Secondary content" },
  { name: "Subtle", cssVar: "--mds-text-subtle", role: "Tertiary / placeholder" },
  { name: "Border", cssVar: "--mds-border", role: "Hairline separators" },
  { name: "Accent", cssVar: "--mds-accent", role: "Primary actions and focus" },
  { name: "Success", cssVar: "--mds-success", role: "Positive status" },
  { name: "Warning", cssVar: "--mds-warning", role: "Caution status" },
  { name: "Danger", cssVar: "--mds-danger", role: "Destructive status" },
] as const satisfies readonly ColorToken[];

export const tokens = {
  spacing,
  radius,
  motion,
  easing,
  shadow,
  typography,
  colors,
} as const;
