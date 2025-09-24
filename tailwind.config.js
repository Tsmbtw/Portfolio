/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#8b5cf6',
        secondary: '#06b6d4',
        dark: '#121212',
        'dark-light': '#1e1e1e',
        'dark-border': '#333',
      },
    },
  },
  plugins: [],
}
