/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./historical-atlas/index.html",
    "./historical-atlas/app.js",
    "./historical-atlas/data/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        atlas: {
          slate: "#0b1120",
          gold: "#d4af37",
          goldLight: "#fef08a",
          goldDark: "#b45309"
        }
      }
    }
  }
};
