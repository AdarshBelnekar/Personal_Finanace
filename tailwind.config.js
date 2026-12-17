export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        ink: "#14231f",
        paper: "#f4f5f0",
        moss: "#2f6f5a",
        saffron: "#e8a33d",
        coral: "#d9573f",
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', "sans-serif"],
        sans: ['"DM Sans"', "sans-serif"],
      },
    },
  },
};
