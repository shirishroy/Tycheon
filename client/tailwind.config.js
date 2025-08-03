/** @type {import('tailwindcss').Config} */
export default {
    content: [
      './index.html',
      './src/**/*.{js,jsx,ts,tsx}',
    ],
    theme: {
      extend: {
        fontFamily: {
          satoshi: ['Satoshi', 'sans-serif'],
          inknut: ['"Inknut Antiqua"', 'serif'],
        },
      },
    },
    plugins: [],
  }
  