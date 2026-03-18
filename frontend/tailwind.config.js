/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        purple: {
          50: '#F5F3FF',
          100: '#EDE9FE',
          200: '#DDD6FE',
          300: '#C4B5FD',
          400: '#A78BFA',
          500: '#8B5CF6',
          600: '#7C3AED',
          700: '#6D28D9',
          800: '#5B21B6',
          900: '#4C1D95',
        },
      },
    },
  },
  plugins: [],
  // Safelist to ensure Tailwind JIT generates these classes
  safelist: [
    'text-purple-900',
    'text-purple-800',
    'text-purple-700',
    'bg-purple-600',
    'hover:bg-purple-700',
    'focus:ring-purple-500',
    'border-purple-300',
    'border-purple-400',
    'from-purple-100',
    'via-purple-50',
    'bg-purple-50',
    'placeholder-purple-400',
    'border-red-500',
    'bg-red-50',
    'text-red-600',
  ],
}
