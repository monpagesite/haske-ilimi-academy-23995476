/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: '#8B2635',
        secondary: '#C17817',
        accent: '#1B5E3F',
        background: '#FAF7F2',
        surface: '#F0EBE3',
        text: '#1A1614',
        'text-muted': '#6B5D57',
        border: '#D9CFC4',
      },
      fontFamily: {
        sans: ['Source Sans 3', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Crimson Pro', 'ui-serif', 'Georgia', 'serif'],
      },
      transitionDuration: {
        '600': '600ms',
      },
    },
  },
  plugins: [],
}
