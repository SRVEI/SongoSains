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
        ink: "#0a0b14",
        surface: "#12142a",
        raised: "#1c1f3d",
        line: "#333962",
        green: "#b9ff66",
        cyan: "#38e8ff",
        pink: "#ff5fd2",
      },
    },
  },
  plugins: [],
};
