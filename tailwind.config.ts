import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: "#1a5c2a",
          dark: "#0f3d1c",
          mid: "#2d7a42",
          light: "#4a9e60",
        },
        sage: "#e8f5eb",
        cream: "#f7faf8",
        gold: "#c9952a",
        ink: "#1a2e1d",
        stone: "#3d5c42",
        mist: "#6b8c70",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "Arial", "sans-serif"],
      },
      maxWidth: {
        content: "1180px",
      },
    },
  },
  plugins: [],
};
export default config;
