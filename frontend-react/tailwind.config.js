/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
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
