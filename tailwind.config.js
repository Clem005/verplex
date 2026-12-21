/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        brand: {
          // Logo blue. Use brand-light for text on black (better contrast).
          DEFAULT: '#1B17FF',
          hover: '#3D3AFF',
          light: '#7A78FF',
          soft: 'rgba(27,23,255,0.15)',
        },
        surface: {
          DEFAULT: '#0d0d0d',
          raised: '#141414',
        },
        leak: '#ef4444',
        fix: '#22c55e',
      },
    },
  },
  plugins: [],
};
