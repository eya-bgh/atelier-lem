/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
     colors: {
  'rouille': '#b7410e',
  'rouille-light': '#d4552a',
  'rouille/80': '#b7410ecc',
  'rouille/10': '#b7410e1a',
}
    },
  },
  plugins: [],
}