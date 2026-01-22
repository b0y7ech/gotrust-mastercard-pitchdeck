import type { Config } from "tailwindcss";
import defaultTheme from "tailwindcss/defaultTheme";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        gotrust: "#0055aa", // GoTRUST Corporate Blue
        "gotrust-blue": "#0055aa",
        mastercard: {
          orange: "#FF5F00",
          red: "#EB001B",
        },
        "mastercard-orange": "#FF5F00",
        "mastercard-red": "#EB001B",
        dark: "#05070a",
      },
      aspectRatio: {
        video: "16 / 9",
      },
      fontFamily: {
        sans: ["Inter", "Montserrat", ...defaultTheme.fontFamily.sans],
      },
    },
  },
  plugins: [],
};

export default config;
