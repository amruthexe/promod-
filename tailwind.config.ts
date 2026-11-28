import type { Config } from "tailwindcss";

/**
 * Design tokens. Contrast figures are against the black page surface (#000).
 *  ink        #F5F5F7  19.3:1  primary text
 *  ink-2      #A1A1A6   8.2:1  secondary text
 *  ink-3      #86868B   5.8:1  tertiary text, captions (still passes 4.5:1 for small text)
 *  rec        #FF453A   6.1:1  the record light — signal only, never decoration
 */
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        surface: {
          DEFAULT: "#000000",
          1: "#0B0B0C",
          2: "#161617",
          3: "#1D1D1F",
        },
        ink: {
          DEFAULT: "#F5F5F7",
          2: "#A1A1A6",
          3: "#86868B",
        },
        hairline: "rgba(255,255,255,0.12)",
        rec: "#FF453A",
      },
      fontFamily: {
        // SF Pro on Apple devices (system font, cannot be self-hosted), Inter everywhere else
        sans: [
          "-apple-system",
          "BlinkMacSystemFont",
          '"SF Pro Text"',
          '"SF Pro Display"',
          "var(--font-inter)",
          '"Helvetica Neue"',
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
        mono: ["ui-monospace", '"SF Mono"', "SFMono-Regular", "Menlo", "Consolas", "monospace"],
      },
      fontSize: {
        // [size, { lineHeight, letterSpacing }] — tracking tightens as size grows, as SF does
        caption: ["0.75rem", { lineHeight: "1.33", letterSpacing: "0" }],
        footnote: ["0.875rem", { lineHeight: "1.43", letterSpacing: "-0.01em" }],
        body: ["1.0625rem", { lineHeight: "1.47", letterSpacing: "-0.022em" }],
        lead: ["clamp(1.1875rem, 1.05rem + 0.6vw, 1.5rem)", { lineHeight: "1.4", letterSpacing: "-0.02em" }],
        title: ["clamp(1.5rem, 1.2rem + 1.2vw, 2.5rem)", { lineHeight: "1.1", letterSpacing: "-0.025em" }],
        headline: ["clamp(2.5rem, 1.6rem + 3.6vw, 5rem)", { lineHeight: "1.05", letterSpacing: "-0.035em" }],
        display: ["clamp(3rem, 1.6rem + 6vw, 7.5rem)", { lineHeight: "0.98", letterSpacing: "-0.045em" }],
      },
      maxWidth: {
        page: "80rem",
      },
      transitionTimingFunction: {
        apple: "cubic-bezier(0.28, 0.11, 0.32, 1)",
        out: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
export default config;
