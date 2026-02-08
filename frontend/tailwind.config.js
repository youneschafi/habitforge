/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        fire: {
          900: '#7c2d12',
          700: '#c2410c',
          500: '#f97316',
          300: '#fb923c',
          100: '#ffedd5',
        },
        growth: {
          700: '#15803d',
          500: '#22c55e',
          300: '#86efac',
        },
      },
    },
  },
  plugins: [],
}