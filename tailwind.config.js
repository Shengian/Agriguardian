/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#fffef5',
          100: '#fffce8',
          200: '#fff8c4',
          300: '#fff28e',
          400: '#ffe552',
          500: '#ffd700',
          600: '#e6c200',
          700: '#cc9900',
          800: '#b38600',
          900: '#997300',
        },
        beige: {
          50: '#faf9f6',
          100: '#f5f3ed',
          200: '#e8e4d8',
          300: '#d9d3c0',
          400: '#c7bea3',
          500: '#b5a886',
        }
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
      },
    },
  },
  plugins: [],
}





