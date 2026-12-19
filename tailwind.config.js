/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#FFFAEF", 100: "#FFF1D4", 200: "#FFE2A8", 300: "#FCCD75", 400: "#F6B548",
          500: "#E99C28", 600: "#CC801C", 700: "#A66519", 800: "#855019", 900: "#6C4218",
        },
        accent: {
          50: "#FFF4F1", 100: "#FFE5DE", 200: "#FECBBE", 300: "#FBA895", 400: "#F4846D",
          500: "#E86A54", 600: "#CF5442", 700: "#AC4436",
        },
        ink: { 950: "#0B0D12", 900: "#0F1218", 800: "#161A22", 700: "#1F242E" },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "Roboto", "sans-serif"],
        display: ['"Plus Jakarta Sans"', "Inter", "sans-serif"],
      },
      boxShadow: {
        soft: "0 1px 2px rgba(22,26,34,0.04), 0 18px 40px -22px rgba(108,66,24,0.28)",
        lift: "0 30px 70px -30px rgba(108,66,24,0.45)",
      },
      keyframes: {
        drift: { "0%,100%": { transform: "translate(0,0) scale(1)" }, "50%": { transform: "translate(40px,30px) scale(1.08)" } },
        "fade-up": { from: { opacity: 0, transform: "translateY(12px)" }, to: { opacity: 1, transform: "none" } },
      },
      animation: {
        drift: "drift 18s ease-in-out infinite",
        "fade-up": "fade-up 0.6s cubic-bezier(0.22,1,0.36,1) both",
      },
    },
  },
  plugins: [],
};
