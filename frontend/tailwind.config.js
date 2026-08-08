/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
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
          DEFAULT: "#171717",
          muted: "#77716B",
          subtle: "#A29A92",
        },
        line: {
          DEFAULT: "#EDE0CF",
          strong: "#E0CFB8",
        },
        success: {
          DEFAULT: "#4F9D69",
          soft: "#E4F1E7",
        },
        warning: {
          DEFAULT: "#C99A2E",
          soft: "#FBF0D8",
        },
        error: {
          DEFAULT: "#D9605A",
          soft: "#FBE7E5",
        },
        info: {
          DEFAULT: "#5A82C4",
          soft: "#E6EDF9",
        },
      },
      fontFamily: {
        sans: ["'Plus Jakarta Sans'", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      fontSize: {
        display: ["3.25rem", { lineHeight: "1.05", letterSpacing: "-0.03em" }],
        h1: ["2.25rem", { lineHeight: "1.15", letterSpacing: "-0.025em" }],
        h2: ["1.75rem", { lineHeight: "1.2", letterSpacing: "-0.02em" }],
        h3: ["1.25rem", { lineHeight: "1.3", letterSpacing: "-0.01em" }],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.5rem",
        pill: "999px",
      },
      boxShadow: {
        soft: "0 1px 2px rgba(23, 23, 23, 0.04), 0 8px 24px -12px rgba(120, 44, 14, 0.14)",
        lifted: "0 2px 4px rgba(23, 23, 23, 0.04), 0 18px 40px -18px rgba(120, 44, 14, 0.22)",
        glow: "0 10px 30px -12px rgba(255, 122, 69, 0.55)",
      },
      transitionTimingFunction: {
        soft: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-in": {
          from: { opacity: "0", transform: "translateY(4px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          from: { opacity: "0", transform: "scale(0.97)" },
          to: { opacity: "1", transform: "scale(1)" },
        },
        "slide-in-right": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        "slide-in-left": {
          from: { transform: "translateX(-100%)" },
          to: { transform: "translateX(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "fade-in": "fade-in 200ms cubic-bezier(0.22, 1, 0.36, 1)",
        "scale-in": "scale-in 180ms cubic-bezier(0.22, 1, 0.36, 1)",
        "slide-in-right": "slide-in-right 240ms cubic-bezier(0.22, 1, 0.36, 1)",
        "slide-in-left": "slide-in-left 240ms cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};
