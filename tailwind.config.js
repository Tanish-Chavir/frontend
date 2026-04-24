/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        background: '#020617', // slate-950
        surface: 'rgba(15, 23, 42, 0.6)', // slate-900 with opacity
        surfaceHover: 'rgba(30, 41, 59, 0.8)', // slate-800
        border: 'rgba(51, 65, 85, 0.4)', // slate-700 with opacity
        primary: {
          500: '#8b5cf6', // violet-500
          600: '#7c3aed', // violet-600
        },
        secondary: {
          500: '#3b82f6', // blue-500
          600: '#2563eb', // blue-600
        },
        accent: {
          500: '#06b6d4', // cyan-500
          600: '#0891b2', // cyan-600
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'hero-glow': 'conic-gradient(from 180deg at 50% 50%, #2a8af6 0deg, #a853ba 180deg, #e92a67 360deg)',
      },
      boxShadow: {
        'glass': '0 4px 30px rgba(0, 0, 0, 0.1)',
        'glow': '0 0 20px rgba(139, 92, 246, 0.3)',
      }
    },
  },
  plugins: [],
}
