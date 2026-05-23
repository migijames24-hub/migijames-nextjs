/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        // ── MigiJames Champagne Palette ──────────────────
        cream: {
          50:  "#FDFCF9",
          100: "#F8F4EE",
          200: "#F2EBE0",
          300: "#EAE0D2",
        },
        champagne: {
          100: "#F0E4D0",
          200: "#E8D9C5",
          300: "#D8C4A8",
          400: "#C9A884",   // Primary accent
          500: "#B8916A",
          600: "#9B7A57",   // Dark accent
          700: "#7A5E41",
          800: "#5C4530",
          900: "#3D2D1E",
        },
        ink: {
          50:  "#F5F2F0",
          100: "#E8E2DC",
          200: "#C5B8AE",
          300: "#A09080",
          400: "#8C7B6B",   // Muted text
          500: "#6B5A4E",
          600: "#5C4E43",   // Body text
          700: "#3F3530",
          800: "#2C2420",   // Primary text
          900: "#1A1410",
        },
        // ── Status colors ─────────────────────────────────
        success: "#4A7C59",
        warning: "#C9942A",
        error:   "#B5453A",
      },
      fontFamily: {
        serif:  ["var(--font-serif)", "Cormorant Garamond", "Playfair Display", "Georgia", "serif"],
        prompt: ["var(--font-prompt)", "Cormorant Garamond", "Prompt", "Sarabun", "system-ui", "sans-serif"],
        sans:   ["var(--font-sans)", "Montserrat", "Sarabun", "system-ui", "sans-serif"],
        thai:   ["var(--font-thai)", "Montserrat", "Sarabun", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-xl": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.1", letterSpacing: "-0.02em" }],
        "display-lg": ["clamp(2rem, 4vw, 3.5rem)",  { lineHeight: "1.15" }],
        "display-md": ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.2" }],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
      },
      borderRadius: {
        "4xl": "2rem",
      },
      boxShadow: {
        "champagne-sm": "0 2px 8px rgba(201,168,132,0.15)",
        "champagne-md": "0 4px 20px rgba(201,168,132,0.25)",
        "champagne-lg": "0 8px 40px rgba(201,168,132,0.3)",
        "warm-sm":      "0 2px 8px rgba(44,36,32,0.08)",
        "warm-md":      "0 4px 24px rgba(44,36,32,0.12)",
      },
      animation: {
        "fade-up":    "fadeUp 0.6s ease-out forwards",
        "fade-in":    "fadeIn 0.5s ease-out forwards",
        "shimmer":    "shimmer 2s linear infinite",
      },
      keyframes: {
        fadeUp: {
          "0%":   { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
    },
  },
  plugins: [],
};
