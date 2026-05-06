import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        fox: {
          "bg-primary": "#F7F8FC",
          "bg-secondary": "#EFF1F7",
          "bg-card": "#FFFFFF",
          border: "#E2E5EF",
          amber: "#7C3AED",
          "amber-muted": "#6D28D9",
          "amber-glow": "rgba(124, 58, 237, 0.10)",
          orange: "#F59E0B",
          "text-primary": "#0F172A",
          "text-secondary": "#64748B",
          "text-muted": "#94A3B8",
          green: "#10B981",
          red: "#EF4444",
          blue: "#3B82F6",
        },
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        "fox-glow": "0 0 0 1px rgba(124, 58, 237, 0.10)",
        "fox-glow-lg":
          "0 0 20px rgba(124, 58, 237, 0.12), 0 0 0 1px rgba(124, 58, 237, 0.10)",
        "fox-card": "0 1px 3px rgba(15, 23, 42, 0.04), 0 1px 2px rgba(15, 23, 42, 0.06)",
        "fox-card-hover": "0 4px 12px rgba(15, 23, 42, 0.08), 0 1px 3px rgba(15, 23, 42, 0.06)",
      },
      animation: {
        "fox-pulse": "fox-pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "fade-in": "fadeIn 0.5s ease-out",
        "slide-up": "slideUp 0.5s ease-out",
      },
      keyframes: {
        "fox-pulse": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};
export default config;
