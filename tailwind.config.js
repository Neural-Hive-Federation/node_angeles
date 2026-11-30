/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        angeles: {
          50: '#fdf8f6',
          100: '#f2e8e5',
          200: '#eaddd7',
          300: '#e0cec7',
          400: '#d2bab0',
          500: '#b76e79', // Rose Gold / Dusty Rose
          600: '#9e5661',
          700: '#7e424c',
          800: '#5e3038',
          900: '#3c1e23',
          dark: '#121113',
          gold: '#d4af37',
          cream: '#faf7f2',
          sand: '#f5efe6'
        }
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
