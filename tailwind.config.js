/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          500: "#22d3ee", /* cyan */
          600: "#06b6d4"
        },
        flair: {
          500: "#a78bfa", /* violet */
          600: "#8b5cf6"
        }
      },
      boxShadow: {
        glass: "0 8px 30px rgba(2, 6, 23, 0.3)"
      },
      backdropBlur: {
        xs: "2px"
      }
    },
  },
  plugins: [],
};