/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#0a0e13',
          900: '#0f141b',
          850: '#141b24',
          800: '#1a232e',
          700: '#243041',
          600: '#33425a',
        },
        accent: {
          DEFAULT: '#2dd4a8',
          soft: '#5ce6c4',
          dim: '#0f3d33',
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
