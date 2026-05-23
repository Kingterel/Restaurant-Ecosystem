/** @type {import('tailwindcss').Config} */
export default { darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#D4AF37',
          light: '#F3E5AB',
          dark: '#996515',
        },
        secondary: {
          DEFAULT: '#050505',
        },
        accent: {
          DEFAULT: '#00FFAA',
        },
        luxury: {
          black: '#050505',
          dark: '#0A0A0A',
          charcoal: '#121212',
          card: '#161616',
          cardElevated: '#202020',
          border: '#2A2A2A',
          borderGold: '#4A3B1B',
        },
        gold: {
          50: '#FDFBF7',
          100: '#FBF4E6',
          200: '#F5E3C0',
          300: '#EFD19A',
          400: '#E9C074',

          500: '#D4AF37', // metallic gold
          600: '#B8962E',
          700: '#997D26',
          800: '#7A641E',
          900: '#5C4A17',
          light: '#E5C483',
          DEFAULT: '#D4AF37',
          dark: '#996515',
          muted: '#C5A880',
        }
      },
      fontFamily: {
        playfair: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
        playfair: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'pulse-subtle': 'pulseSubtle 2s infinite ease-in-out',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.85', transform: 'scale(1.02)' },
        }
      },
      backdropBlur: {
        xs: '2px',
      }
    },
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
}
