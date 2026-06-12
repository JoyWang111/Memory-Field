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
        cream: "var(--cream)",
        "warm-beige": "var(--warm-beige)",
        "brown-gray": "var(--brown-gray)",
        "brown-light": "var(--brown-light)",
        sage: "var(--sage)",
        "sage-light": "var(--sage-light)",
        terracotta: "var(--terracotta)",
        "off-white": "var(--off-white)",
      },
      fontFamily: {
        cormorant: ["var(--font-cormorant)", "serif"],
        "eb-garamond": ["var(--font-eb-garamond)", "serif"],
        inter: ["var(--font-inter)", "sans-serif"],
      },
      maxWidth: {
        content: "1200px",
        gallery: "1400px",
      },
      animation: {
        fadeIn: "fadeIn 0.8s ease",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
