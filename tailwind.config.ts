import type { Config } from "tailwindcss";
export default {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        coral: { 50:"#FAECE7", 100:"#F5C4B3", 200:"#F0997B", 400:"#D85A30", 600:"#993C1D", 800:"#712B13", 900:"#4A1B0C" },
        teal:  { 50:"#E1F5EE", 100:"#9FE1CB", 400:"#1D9E75", 600:"#0F6E56", 800:"#085041", 900:"#04342C" },
        sand:  { 50:"#F1EFE8", 100:"#D3D1C7", 400:"#888780", 600:"#5F5E5A", 800:"#444441", 900:"#2C2C2A" },
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
      animation: { "fade-up": "fadeUp 0.5s ease forwards", "fade-in": "fadeIn 0.4s ease forwards" },
      keyframes: { fadeUp: { from:{ opacity:"0", transform:"translateY(16px)" }, to:{ opacity:"1", transform:"translateY(0)" } }, fadeIn:{ from:{opacity:"0"}, to:{opacity:"1"} } },
    },
  },
  plugins: [],
} satisfies Config;
