/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: {
          DEFAULT: "#070708",
          light: "#0D0D0F",
          card: "rgba(18, 18, 20, 0.65)",
          glass: "rgba(10, 10, 12, 0.75)"
        },
        gold: {
          light: "#F0D7AC",
          DEFAULT: "#C5A880",
          dark: "#9E8159",
          muted: "rgba(197, 168, 128, 0.3)"
        }
      },
      fontFamily: {
        serif: ["'Playfair Display'", "serif"],
        sans: ["'Outfit'", "sans-serif"]
      },
      boxShadow: {
        'gold-glow': '0 0 15px rgba(197, 168, 128, 0.12)',
        'gold-glow-lg': '0 0 25px rgba(197, 168, 128, 0.2)',
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [],
}
