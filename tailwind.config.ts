import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Glow theme — Dr Farrukh Skin Clinic. Warm blush ivory base,
        // deep plum ink, rosewood accent. Deliberately NOT the dental
        // clinics' slate-teal (ADC), forest green (M&A), navy+blue
        // (Asad), plum+honey (Dental Home) or terracotta (Advance
        // Dental). Token names are kept from the shared skeleton so
        // components work unchanged; only the values change.
        navy: {
          50: "#f6e9ec",
          100: "#efd9de",
          200: "#ddb3bd",
          300: "#c48a99",
          400: "#a86578",
          500: "#8f4c60",
          600: "#7a3c50",
          700: "#5f2c3d",
          800: "#3a1f2b",
          900: "#2a141e",
          950: "#1c0d14",
        },
        // Rosewood — the accent (buttons, highlights).
        accent: {
          DEFAULT: "#c05a6e",
          dark: "#9e4557",
          light: "#f6e3e6",
        },
        ice: "#fbf5f0",
        mist: "#f3e4de",
        gold: "#c99a5b",
        ink: "#3a1f2b",
        muted: "#6b5560",
      },
      fontFamily: {
        display: ['"Fraunces"', '"Georgia"', "serif"],
        sans: ['"Inter"', "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
