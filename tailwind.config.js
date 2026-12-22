/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0D0D0D',
          900: '#141414',
          850: '#1A1A1A',
          800: '#222222',
          700: '#2E2E2E',
          600: '#424242',
        },
        accent: {
          DEFAULT: '#E62E2D',
          hover: '#F23C3B',
          soft: '#FF706F',
          dim: '#2B1111',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        ar: ['"IBM Plex Sans Arabic"', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
