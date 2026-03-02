import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#FAF6EE",
        sage: {
          50: "#F0F5EE",
          100: "#DCE8D8",
          200: "#A8C5A0",
          300: "#7AAF72",
          400: "#5A9050",
          500: "#4A7A3E",
          600: "#3D6535",
          700: "#2E4E26",
        },
        earth: {
          50: "#FAF3E8",
          100: "#F0E0C4",
          200: "#D4B896",
          300: "#B8906A",
          400: "#9C6840",
          500: "#7A5C3A",
          600: "#5E4428",
          700: "#422E18",
        },
      },
      fontFamily: {
        serif: ["var(--font-lora)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
