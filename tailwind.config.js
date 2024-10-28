/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./components/**/*.{js,vue,ts}",
    "./layouts/**/*.vue",
    "./pages/**/*.vue",
    "./plugins/**/*.{js,ts}",
    "./app.vue",
    "./error.vue",
  ],
  theme: {
    extend: {
      colors: {
        blueColor: "#2F67CE",
        textBlue: "#0448C4",
        backgroundHeader: "#030712",
        newBorder: "#98B4E7",
        f9: "#E6EDF9",
        e6: "#E6F2E6",
        a6: "#A6A6A6",
        db: "#D1D5DB",
        greenColor: "#2B962B",
      },
      boxShadow: {
        shadowCustom: "0px 2px 4px 0px #0000001A",
      },
      fontFamily: {
        Cairo: "Cairo",
      },
      screens: {
        semi: "920px",
      },
    },
  },
  plugins: [],
};
