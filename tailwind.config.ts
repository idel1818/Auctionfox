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
          "bg-primary": "#0D0D0B",
          "bg-secondary": "#141410",
          "bg-card": "#1A1A15",
          border: "#2A2A22",
          amber: "#EF9F27",
          "amber-muted": "#BA7517",
          "amber-glow": "rgba(239, 159, 39, 0.12)",
          "text-primary": "#F0EDE4",
          "text-secondary": "#8A8777",
          "text-muted": "#4A4840",
          green: "#4CAF82",
          red: "#E05252",
          blue: "#4A9EE0",
        },
      },
      fontFamily: {
        display: ["Syne", "sans-serif"],
        body: ["DM Sans", "sans-serif"],
        mono: ["JetBrains Mono", "monospace"],
      },
      boxShadow: {
        "fox-glow": "0 0 0 1px rgba(239, 159, 39, 0.12)",
        "fox-glow-lg":
          "0 0 20px rgba(239, 159, 39, 0.15), 0 0 0 1px rgba(239, 159, 39, 0.12)",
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
