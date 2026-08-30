/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "#0E1120",
          900: "#161829",
          800: "#1B1E33",
        },
        paper: {
          DEFAULT: "#F5F6F8",
          dim: "#ECEEF2",
          card: "#FFFFFF",
        },
        signal: {
          // Nominativ
          nom: "#3B4C9E",
          // Akkusativ
          akk: "#C99A3C",
          // Dativ
          dat: "#A83250",
          // Genitiv
          gen: "#2E8B7C",
        },
        ember: {
          50: "#FDF3E7",
          100: "#F9E1BF",
          400: "#D4A017",
          500: "#C08A12",
          600: "#9C6C0B",
        },
        slate: {
          925: "#161829",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
        dari: ["var(--font-dari)", "sans-serif"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(14,17,32,0.04), 0 8px 24px -12px rgba(14,17,32,0.12)",
        glow: "0 0 0 1px rgba(212,160,23,0.25), 0 0 24px rgba(212,160,23,0.18)",
      },
      keyframes: {
        pulseNode: {
          "0%, 100%": { opacity: 1, filter: "drop-shadow(0 0 0px currentColor)" },
          "50%": { opacity: 0.85, filter: "drop-shadow(0 0 6px currentColor)" },
        },
        travel: {
          "0%": { strokeDashoffset: 240 },
          "100%": { strokeDashoffset: 0 },
        },
        rise: {
          "0%": { opacity: 0, transform: "translateY(6px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
      },
      animation: {
        pulseNode: "pulseNode 2.4s ease-in-out infinite",
        travel: "travel 1.6s ease-out forwards",
        rise: "rise 0.35s ease-out forwards",
      },
    },
  },
  plugins: [],
};
