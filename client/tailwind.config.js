export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ["Plus Jakarta Sans", "system-ui", "-apple-system", "sans-serif"]
      },
      colors: {
        forest: {
          50: "#f2f8f5",
          100: "#dceee4",
          200: "#b8dcc9",
          600: "#186a44",
          700: "#114b30",
          800: "#0b3b24",
          900: "#072617"
        },
        harvest: {
          50: "#fffdf2",
          100: "#fef6d8",
          200: "#fceaa8",
          400: "#fae084",
          500: "#d4af37",
          600: "#b59024"
        },
        gold: {
          50: "#fffdf2",
          100: "#fef6d8",
          200: "#fceaa8",
          300: "#fae084",
          400: "#f7d460",
          500: "#d4af37",
          600: "#b59024",
          700: "#856714"
        },
        terracotta: {
          50: "#fdece9",
          100: "#fbd5ce",
          200: "#f5aa9d",
          500: "#e05a42",
          600: "#d84a32",
          700: "#b63822"
        },
        sage: {
          50: "#eef6f4",
          100: "#d6ebe6",
          200: "#add7cd",
          600: "#1d6a5b",
          700: "#155246"
        },
        parchment: {
          50: "#ffffff",
          100: "#f8faf9",
          200: "#eef3f0",
          300: "#d9e3dd"
        },
        espresso: {
          700: "#374151",
          800: "#1f2937",
          900: "#111827"
        }
      }
    }
  },
  plugins: []
};
