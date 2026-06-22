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
        // Calm, grounding wellness palette inspired by sound-healing studios
        cream: "#FAF6EF",
        sand: "#EFE6D6",
        clay: "#E4D6C2",
        sage: {
          50: "#F1F3EC",
          100: "#DDE3D2",
          200: "#C3CDB1",
          300: "#A6B58D",
          400: "#8A9A70",
          500: "#6F8158",
          600: "#586A45",
          700: "#445235",
          800: "#333E28",
          900: "#26301F",
        },
        gold: {
          300: "#D8B98C",
          400: "#C9A26A",
          500: "#B98A4E",
          600: "#9E7339",
        },
        ink: "#2B3326",
        muted: "#5C6353",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -20px rgba(58, 70, 45, 0.25)",
        card: "0 12px 40px -18px rgba(58, 70, 45, 0.22)",
      },
      borderRadius: {
        xl2: "1.75rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-float": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out both",
        "slow-float": "slow-float 9s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
