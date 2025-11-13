
/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // ✅ Enables class-based dark mode
  content: ["./src/**/*.{astro,html,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: {
          light: '#ffffff',
          dark: '#0f172a',
        },
        text: {
          light: '#1e293b',
          dark: '#f8fafc',
        },
        accent: {
          light: '#0ea5e9',
          dark: '#38bdf8',
        },
      },
    },
  },
  plugins: [],
};
