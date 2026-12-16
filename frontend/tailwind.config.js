/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
    extend: {
      fontFamily: {
        grotesk: ["Grotesk", "sans-serif"],
      },
      colors: {
        ink: "#0a1226",
        surface: "#101b36",
        raised: "#172646",
        line: "#2f4470",
        green: "#5eead4",
        cyan: "#7dd3fc",
        pink: "#f472b6",
      },
    },
  },
  plugins: [],
};
