/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brandBlue: "#0A84FF",
        brandRed: "#E53935",
      },
      boxShadow: {
        soft: "0 6px 20px rgba(2,6,23,0.06)"
      }
    },
  },
  plugins: [],
};
