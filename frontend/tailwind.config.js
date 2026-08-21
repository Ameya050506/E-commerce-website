/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        brand: {
          blue: '#1E40AF',      // Primary Blue
          blueLight: '#3B82F6', // Secondary Blue
          orange: '#F97316',    // Action / Accent Orange
          orangeHover: '#EA580C',
          lightBg: '#F8FAFC',  // Light Gray Canvas
          surface: '#FFFFFF',   // Card Surface
          darkBg: '#0F172A',    // Dark Mode Canvas
          darkSurface: '#1E293B',
          muted: '#64748B'      // Gray Text
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif']
      }
    },
  },
  plugins: [],
}