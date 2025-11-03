import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          bg: "#0b0b0d",
          panel: "#0d0d0f",
          card: "#111113",
          border: "#1b1b1f",
        },
      },
    },
  },
};
export default config;
