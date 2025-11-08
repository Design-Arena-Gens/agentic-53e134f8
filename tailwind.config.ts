import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#f5f9ff",
          100: "#e8f0ff",
          200: "#c5d9ff",
          300: "#93b7ff",
          400: "#5e8bff",
          500: "#2e5bff",
          600: "#1e3cff",
          700: "#172fd1",
          800: "#1327a4",
          900: "#111f7d"
        },
        accent: "#ff914d",
        "accent-dark": "#ff7c26"
      },
      fontFamily: {
        sans: ["var(--font-inter)"],
        display: ["var(--font-manrope)"]
      },
      boxShadow: {
        card: "0 30px 60px -30px rgba(17, 31, 125, 0.35)"
      }
    }
  },
  plugins: []
};

export default config;
