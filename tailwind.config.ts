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
        // 古建筑主题色
        ancient: {
          brown: "#8B4513",
          gold: "#DAA520",
          cream: "#F5F5DC",
          red: "#DC143C",
          dark: "#2C1810",
          light: "#FFF8DC",
        },
      },
      fontFamily: {
        serif: ["Noto Serif SC", "SimSun", "serif"],
        sans: ["Noto Sans SC", "SimHei", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic":
          "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
