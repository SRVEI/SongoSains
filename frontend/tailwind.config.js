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
        ink: "#07060f",
        surface: "#0e0b1c",
        raised: "#17122b",
        line: "#3b2d6b",
        green: "#39ff88",
        cyan: "#22e6ff",
        pink: "#ff4bd8",
        violet: "#a855f7",
      },
    },
  },
  plugins: [],
};
