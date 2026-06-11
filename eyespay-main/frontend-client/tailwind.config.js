/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      screens: {
        xs: '390px',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          50:  '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#14532d',
        },
      },
      backgroundImage: {
        'brand-gradient':
          'linear-gradient(135deg, #16a34a 0%, #22c55e 40%, #4ade80 100%)',
        'app-radial':
          'radial-gradient(circle at 10% 10%, rgba(22,163,74,0.08), transparent 40%), radial-gradient(circle at 90% 60%, rgba(16,185,129,0.05), transparent 40%)',
      },
      boxShadow: {
        brand: '0 12px 24px -8px rgba(22,163,74,0.6)',
        'brand-soft': '0 8px 20px -8px rgba(22,163,74,0.4)',
      },
      keyframes: {
        'fade-in': {
          '0%': { opacity: '0', transform: 'translateY(6px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-in': 'fade-in 0.25s ease-out',
      },
    },
  },
  plugins: [],
};
