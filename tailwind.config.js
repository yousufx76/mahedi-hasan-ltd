/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // This is a close match to your logo's neon lime/green
        brand: {
          DEFAULT: '#a3ff00', 
          dark: '#82cc00',
        }
      }
    },
  },
  plugins: [],
}