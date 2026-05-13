/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        surface: '#091017',
      },
      boxShadow: {
        glow: '0 0 35px rgba(34, 211, 238, 0.16)',
      },
    },
  },
  plugins: [],
}
