import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Primary pastel beige palette
        beige: {
          50: "#FDFBF8",
          100: "#FAF6F0",
          200: "#F3ECE1",
          300: "#E9DEC9",
          400: "#D7C5AC",
          500: "#BFA789",
        },
        // Soft pastel pink accent palette
        blush: {
          50: "#FDF6F7",
          100: "#F9EAEB",
          200: "#F2D5D9",
          300: "#E7B7BE",
          400: "#D48E99",
          500: "#BC6E7B",
          600: "#9E5361",
          700: "#7E3E4B",
        },
        // Warm editorial inks
        ink: {
          900: "#2F2520",
          800: "#3E322B",
          600: "#63534A",
          500: "#7A695F",
          400: "#9C8B80",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px -12px rgba(62, 50, 43, 0.08)",
        elevated: "0 18px 45px -16px rgba(158, 83, 97, 0.14)",
        card: "0 2px 12px -4px rgba(62, 50, 43, 0.05)",
      },
      borderRadius: {
        btn: "0.5rem", // Slightly rounded buttons & action links (8px)
        editorial: "0.875rem", // Soft architectural card corners (14px)
      },
    },
  },
  plugins: [],
};

export default config;
