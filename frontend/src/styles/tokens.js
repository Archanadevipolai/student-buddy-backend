/**
 * Centralized design tokens for Student Buddy.
 * Tailwind reads the same values from tailwind.config.js; this module exposes
 * them to JavaScript (charts, inline styles, canvas rendering).
 */

export const colors = {
  background: "#F8F1E6",
  surface: "#FFFDF9",
  card: "#FFF9F1",
  coral: {
    50: "#FFF3EC",
    100: "#FFE4D5",
    200: "#FFD8BD",
    300: "#FFC49E",
    400: "#FFB07C",
    500: "#FF7A45",
    600: "#F2622B",
    700: "#CC4B18",
    800: "#9E3A12",
    900: "#782C0E",
  },
  ink: {
    base: "#171717",
    muted: "#77716B",
    subtle: "#A29A92",
  },
  line: {
    base: "#EDE0CF",
    strong: "#E0CFB8",
  },
  success: { base: "#4F9D69", soft: "#E4F1E7" },
  warning: { base: "#C99A2E", soft: "#FBF0D8" },
  error: { base: "#D9605A", soft: "#FBE7E5" },
  info: { base: "#5A82C4", soft: "#E6EDF9" },
};

export const radii = {
  sm: "0.5rem",
  md: "0.75rem",
  lg: "1rem",
  xl: "1.25rem",
  xxl: "1.5rem",
  pill: "999px",
};

export const shadows = {
  soft: "0 1px 2px rgba(23, 23, 23, 0.04), 0 8px 24px -12px rgba(120, 44, 14, 0.14)",
  lifted:
    "0 2px 4px rgba(23, 23, 23, 0.04), 0 18px 40px -18px rgba(120, 44, 14, 0.22)",
  glow: "0 10px 30px -12px rgba(255, 122, 69, 0.55)",
};

export const fonts = {
  sans: "'Plus Jakarta Sans', ui-sans-serif, system-ui, sans-serif",
  mono: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace",
};

/** Ordered palette for Recharts series so charts stay on-brand. */
export const chartPalette = [
  colors.coral[500],
  colors.coral[400],
  colors.coral[200],
  colors.info.base,
  colors.success.base,
  colors.warning.base,
];

export const chartTheme = {
  grid: colors.line.base,
  axis: colors.ink.muted,
  tooltipBackground: colors.card,
  tooltipBorder: colors.line.strong,
};

export default { colors, radii, shadows, fonts, chartPalette, chartTheme };
