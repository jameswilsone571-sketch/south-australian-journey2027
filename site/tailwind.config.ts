import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: "#173D35",
        "forest-deep": "#0F2A24",
        "forest-soft": "#225248",
        gold: "#C5A46D",
        "gold-light": "#DFC79C",
        ivory: "#F8F6F0",
        sandstone: "#D8C7AA",
        charcoal: "#292D2B",
      },
      fontFamily: {
        display: ["Playfair Display", "Georgia", "serif"],
        body: ["Lato", "Inter", "Arial", "sans-serif"],
        sans: ["Inter", "Lato", "Arial", "sans-serif"],
      },
      letterSpacing: { editorial: "0.22em", wideish: "0.12em" },
      boxShadow: {
        card: "0 18px 50px -24px rgba(23,61,53,0.22)",
        lift: "0 26px 60px -28px rgba(23,61,53,0.30)",
      },
      transitionTimingFunction: { lux: "cubic-bezier(0.22, 1, 0.36, 1)" },
    },
  },
  plugins: [],
};
export default config;
