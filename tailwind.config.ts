import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: {
          950: "#070B14",
          900: "#0B1220",
          800: "#101A2E",
          700: "#182339",
          600: "#22304A",
          500: "#33456B",
        },
        ink: {
          100: "#F1F5FC",
          300: "#C4CEE0",
          500: "#8B96AC",
          700: "#5B667E",
        },
        brand: {
          400: "#5B9BFF",
          500: "#3B7BF6",
          600: "#2E63DB",
          700: "#234FB5",
        },
        teal: {
          400: "#4DE8D3",
          500: "#2ED3BC",
        },
        good: "#2ECC81",
        bad: "#F45B69",
        warn: "#F5B942",
        ebay: "#3B7BF6",
        shopify: "#2ECC81",
        amazon: "#FF9F43",
        walmart: "#4DA3FF",
      },
      fontFamily: {
        display: ["var(--font-sora)", "sans-serif"],
        body: ["var(--font-inter)", "sans-serif"],
        mono: ["var(--font-jbmono)", "monospace"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(91,155,255,0.15), 0 8px 30px -8px rgba(59,123,246,0.35)",
        card: "0 1px 0 rgba(255,255,255,0.03) inset, 0 8px 24px -12px rgba(0,0,0,0.5)",
      },
      backgroundImage: {
        "radial-glow":
          "radial-gradient(600px circle at var(--x,50%) var(--y,0%), rgba(59,123,246,0.16), transparent 60%)",
        "brand-gradient": "linear-gradient(135deg,#3B7BF6 0%,#2ED3BC 100%)",
      },
      keyframes: {
        pulseRing: {
          "0%": { transform: "scale(0.9)", opacity: "0.6" },
          "70%": { transform: "scale(1.4)", opacity: "0" },
          "100%": { transform: "scale(1.4)", opacity: "0" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        pulseRing: "pulseRing 2.4s cubic-bezier(0.4,0,0.6,1) infinite",
        fadeUp: "fadeUp 0.5s ease forwards",
        shimmer: "shimmer 2.5s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
