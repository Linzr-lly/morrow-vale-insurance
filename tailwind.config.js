/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './quote.html', './claims.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        parchment: '#F4F0E6',
        paper: '#FFFDF8',
        forest: '#183B35',
        pine: '#2E5B50',
        clay: '#C86F4B',
        sage: '#DCE5D8',
        muted: '#66736D',
        line: '#CBD3C8',
        error: '#9B3E35',
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Public Sans', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '1280px',
      },
    },
  },
  plugins: [],
};
