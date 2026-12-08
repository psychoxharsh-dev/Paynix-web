/** @type {import('tailwindcss').Config} */
export default {
  content: ['./app/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#17181a',
        card: '#222426',
        card2: '#2b2d30',
        cr: '#f4efe4',
        mu: '#9a9a96',
        ok: '#b5d6a7',
        pe: '#e8b96a',
        bad: '#e8918b',
        bl: '#9fc0e0',
      },
      fontFamily: {
        sans: ['Manrope', 'sans-serif'],
        serif: ['"Playfair Display"', 'serif'],
      },
    },
  },
  plugins: [],
};
