/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      screens: { xs: '390px' },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        green: {
          neon:  '#3de877',
          lime:  '#37d67a',
          dark:  '#09130e',
          glass: 'rgba(55,214,122,0.12)',
        },
      },
    },
  },
  plugins: [],
};
