import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        pink:  {
          50:  "#fff0f5",
          100: "#ffe4ee",
          200: "#ffc8db",
          300: "#ff9cbf",
          400: "#ff6fa3",
          500: "#f74f8a",
          600: "#e02d6e",
        },
        peach: {
          50:  "#fff7f2",
          100: "#ffeee5",
          200: "#ffd4bc",
          300: "#ffb490",
          400: "#ff8e5e",
        },
        mint:  {
          100: "#e6f9f1",
          200: "#c0f0d8",
          300: "#7ddbb0",
        },
        sky:   {
          100: "#e0f2fe",
          200: "#bae6fd",
          300: "#7dd3fc",
        },
        lemon: {
          100: "#fefce8",
          200: "#fef08a",
        },
        lavender: {
          100: "#f5f3ff",
          200: "#ddd6fe",
          300: "#c4b5fd",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
      borderRadius: {
        "4xl": "2rem",
        "5xl": "3rem",
      },
      boxShadow: {
        "soft":  "0 4px 24px rgba(0,0,0,0.07)",
        "card":  "0 2px 16px rgba(0,0,0,0.08)",
        "hover": "0 8px 40px rgba(0,0,0,0.13)",
      },
    },
  },
  plugins: [],
};

export default config;
