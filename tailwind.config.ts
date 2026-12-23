import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: "#FAF8F4",
        navy: "#0F2A44",
        navydeep: "#0A1E33",
        teal: "#0E7C86",
        tealdeep: "#0A5F67",
        tealsoft: "#E6F2F2",
        inktext: "#1B2A3A",
        muted: "#52657A",
        line: "#E2DCD0",
        lineteal: "#CFE0E0",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(15, 42, 68, 0.08)",
        lift: "0 18px 40px rgba(15, 42, 68, 0.14)",
      },
    },
  },
  plugins: [],
};
export default config;
