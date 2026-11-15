/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
      },
      colors: {
        primary: {
          DEFAULT: '#3760F8',
          light: '#587DF9',
          dark: '#2147D6',
          50: '#EFF4FF',
          100: '#DBE5FE',
          200: '#BFD0FE',
        },
        secondary: {
          DEFAULT: '#D3FE4F',
          dark: '#A4DE1B',
          light: '#F5FED4',
        },
      },
    },
  },
  plugins: [],
}
