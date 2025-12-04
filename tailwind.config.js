/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./public/index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#1f8267",
        secondary: "#262626",
        accent: "#d3d3d3",
      },
    },
  },
  plugins: [],
};
