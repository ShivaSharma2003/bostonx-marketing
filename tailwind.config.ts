import type { Config } from "tailwindcss";
import forms from "@tailwindcss/forms";
import typography from "@tailwindcss/typography";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          blue: "#2563EB",
          electric: "#0EA5E9",
          ink: "#0F172A",
          muted: "#475569",
          surface: "#F8FBFF",
          navy: "#020617",
        },
      },
      boxShadow: {
        glow: "0 24px 80px rgba(14, 165, 233, 0.24)",
        soft: "0 20px 55px rgba(15, 23, 42, 0.10)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [forms, typography],
};

export default config;
