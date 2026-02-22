/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        hn: {
          orange: '#ff6600',
          bg: '#f6f6ef',
        },
      },
    },
  },
  plugins: [],
};
