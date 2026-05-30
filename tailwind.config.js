/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        celpipNavy: '#1f3a5f',
        celpipBlue: '#2563eb',
        celpipGray: '#e5e7eb',
        celpipRed: '#dc2626',
      },
    },
  },
  plugins: [],
};
