/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: '#1F7A8C',
        secondary: '#2C3E50',
        accent: '#27AE60',
        background: '#F8FAFC',
        card: '#FFFFFF',
        textMain: '#1F2937',
        textSec: '#4B5563',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        heading: ['Poppins', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
