import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./src/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: "#fff5f7",
          100: "#ffe4ea",
          200: "#ffccd9",
          300: "#ffb3c8",
          400: "#ff9ab6",
          500: "#ff82a5"
        }
      },
      boxShadow: {
        dreamy: "0 15px 40px rgba(255, 130, 165, 0.25)"
      },
      backgroundImage: {
        "romantic-gradient":
          "linear-gradient(135deg, #ffe4ea 0%, #ffd6e0 35%, #f8d7ff 100%)"
      }
    }
  },
  plugins: []
};

export default config;

