/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        body: ['Outfit', 'system-ui', 'sans-serif'],
      },
      colors: {
        surface: {
          DEFAULT: '#ffffff',
          dark: '#141414',
        },
        card: {
          DEFAULT: '#ffffff',
          dark: '#1e1e1e',
        },
        border: {
          DEFAULT: '#e2e2e2',
          dark: '#2a2a2a',
        },
        muted: {
          DEFAULT: '#888888',
          dark: '#777777',
        },
      },
    },
  },
  plugins: [],
}
