import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        base: "rgb(var(--base) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        card: "rgb(var(--card) / <alpha-value>)",
        surface: "#0b0b0c",
        neon: {
          DEFAULT: "#8DFF00",
          soft: "#a6ff3d",
        },
        accent: {
          green: "#8DFF00",
          blue: "#27B7FF",
          yellow: "#FFD60A",
          pink: "#FF49C0",
          cyan: "#22E0E0",
          purple: "#A66BFF",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "20px",
        "3xl": "28px",
      },
      boxShadow: {
        neon: "0 0 0 1px rgba(141,255,0,0.35), 0 0 28px rgba(141,255,0,0.25)",
        "neon-lg": "0 0 0 1px rgba(141,255,0,0.5), 0 0 60px rgba(141,255,0,0.35)",
        glass: "0 8px 40px rgba(0,0,0,0.45)",
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(circle at 20% 10%, rgba(141,255,0,0.10), transparent 40%), radial-gradient(circle at 85% 0%, rgba(39,183,255,0.08), transparent 45%)",
      },
      keyframes: {
        "pulse-glow": {
          "0%, 100%": { opacity: "0.6" },
          "50%": { opacity: "1" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
      animation: {
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
