import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        obsidian: "#0B0B0A",
        charcoal: "#161513",
        "charcoal-light": "#1C1A18",
        gold: "#EAB308",
        "gold-muted": "#C9941A",
        crimson: "#DC2626",
        alabaster: "#F8FAFC",
        border: "#262420",
        "border-subtle": "#1F1D1A",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        ethiopic: ["var(--font-ethiopic)", "Noto Sans Ethiopic", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(234,179,8,0.16)",
        card: "0 8px 32px rgba(0,0,0,0.35)",
      },
      keyframes: {
        marquee: { "0%": { transform: "translateX(0)" }, "100%": { transform: "translateX(-50%)" } },
        float: { "0%,100%": { transform: "translateY(0)" }, "50%": { transform: "translateY(-8px)" } },
      },
      animation: {
        marquee: "marquee 32s linear infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
