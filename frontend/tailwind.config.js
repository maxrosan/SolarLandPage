/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        solar: {
          50: '#fef9ee',
          100: '#fef3d7',
          200: '#fce3af',
          300: '#f9cd7c',
          400: '#f5ab47',
          500: '#f29021',
          600: '#e37417',
          700: '#bc5915',
          800: '#964618',
          900: '#793b17',
        },
      },
    },
  },
  plugins: [],
}
