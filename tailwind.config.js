/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'accent': '#3B82F6',
        'accent-dark': '#2563EB',
        'royal-blue': '#1E3A8A',
        'sky-blue': '#3B82F6',
        'cyan': '#06B6D4',
        'dark-bg': '#0B1120',
        'text-slate': '#CBD5E1',
      },
    },
  },
  plugins: [],
}
