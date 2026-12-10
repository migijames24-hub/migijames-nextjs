/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // ── Rolls-Royce Light Cool–Warm Atelier Palette ───
        canvas: "#ffffff",
        "cool-mist": "#f4f6f8",
        "warm-ivory": "#faf8f5",
        "surface-1": "#f5f5f5",
        surface: {
          DEFAULT: "#f5f5f5",
          1: "#f5f5f5",
        },
        ink: {
          DEFAULT: "#0a0a0a",
          muted: "#666666",
          subtle: "#e5e5e5",
        },
        hairline: "rgba(0, 0, 0, 0.15)",
        // ── Status colors ─────────────────────────────────
        success: "#4A7C59",
        warning: "#C9942A",
        error: "#B5453A",
      },
      fontFamily: {
        display: ["var(--font-display)", "Cormorant Garamond", "Georgia", "serif"],
        ui: ["var(--font-ui)", "var(--font-thai)", "Josefin Sans", "IBM Plex Sans Thai", "sans-serif"],
        thai: ["var(--font-thai)", "IBM Plex Sans Thai", "sans-serif"],
        // Aliases for existing components until migrated
        serif: ["var(--font-display)", "Cormorant Garamond", "Georgia", "serif"],
        sans: ["var(--font-ui)", "var(--font-thai)", "Josefin Sans", "IBM Plex Sans Thai", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.1", letterSpacing: "2.5px", fontWeight: "300" }],
        "display-lg": ["clamp(2rem, 4vw, 3.5rem)", { lineHeight: "1.15", letterSpacing: "2.5px", fontWeight: "300" }],
        "display-md": ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.2", letterSpacing: "2.5px", fontWeight: "300" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      borderRadius: {
        none: "0px",
        pill: "99px",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "fade-in": "fadeIn 0.5s ease-out forwards",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
