import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0F52FF",
        secondary: "#10B981",
        neutralText: "#64748B",
        appBg: "#F1F5F9",
        sidebar: "#1E2433"
      },
      fontFamily: {
        heading: ["Manrope", "sans-serif"],
        body: ["Work Sans", "sans-serif"]
      },
      boxShadow: {
        soft: "0 16px 40px rgba(15, 82, 255, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
