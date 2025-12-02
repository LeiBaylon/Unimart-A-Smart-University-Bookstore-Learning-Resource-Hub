/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#FFF8F0',
          100: '#FEECD6',
          200: '#FDD9AD',
          300: '#FCC684',
          400: '#E5B85C',
          500: '#D4A650',
          600: '#B8860B',
          700: '#9A7310',
          800: '#7D5F0D',
          900: '#5E480A',
        },
        maroon: {
          50: '#FFF0F3',
          100: '#FFD6DD',
          200: '#FFADB8',
          300: '#FF8494',
          400: '#D94567',
          500: '#B8194D',
          600: '#800020',
          700: '#6B0018',
          800: '#560013',
          900: '#40000E',
        },
        gold: {
          50: '#FFFEF0',
          100: '#FFFAD6',
          200: '#FFF5AD',
          300: '#FFEF84',
          400: '#FFE55C',
          500: '#DAA520',
          600: '#B8860B',
          700: '#9A7310',
          800: '#7D5F0D',
          900: '#5E480A',
        },
        accent: {
          500: '#B8860B',
          600: '#9A7310',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
