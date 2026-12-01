/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './services/**/*.html', './areas/**/*.html', './js/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
