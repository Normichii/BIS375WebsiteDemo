/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // One deep green accent (sustainability / reuse)
        brand: {
          50: '#eef7f2',
          100: '#d5ebde',
          200: '#aed7c0',
          300: '#7dbd9b',
          500: '#2a8a5a',
          600: '#1d7348',
          700: '#165c3a',
          800: '#124a2f',
          900: '#0e3a25',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
