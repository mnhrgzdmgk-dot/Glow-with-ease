/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          cream: '#FAF5F0',
          blush: '#E8C4C4',
          pink: '#F0D5D5',
          rose: '#C9A9A9',
          terracotta: '#C9755A',
          gold: '#D4AF37',
          taupe: '#A0897A',
          offwhite: '#F5F0EB',
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}

