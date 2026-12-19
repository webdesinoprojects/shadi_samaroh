/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        primary: ["Lexend"],
        secondary: ["Open Sans"],

      },
      colors: {
        "primary": "#DB2777",
        "primary2": "#EC4899",
        "secondary": "#FFF1F6",
        "secondary2": "#FFFFFF",
        "dark": "#240713",
        "heading": "#4A102B",
        "Description": "#6B4557",
        "Description2": "#E9B5CD",
        "heading2": '#FFF1F7',
        "dp": "#C084A3",
        "db": "#6B1B42",
      }
    },
  },
  plugins: [],
}
