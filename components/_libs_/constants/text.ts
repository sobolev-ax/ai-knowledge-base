export const fontFamilies = {
  sans: "var(--font-geist-sans)",
  mono: "var(--font-geist-mono)",
} as const;

export const fontSizes = {
  small: "0.875rem",
  body: "1.125rem",
  display: "clamp(2.5rem, 6vw, 3.75rem)",
} as const;

export const fontWeights = {
  medium: 500,
  semibold: 600,
} as const;

export const lineHeights = {
  compact: 1.25,
  body: 1.75,
} as const;
