export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        'espresso': '#3B2F2F',
        'antique-gold': '#C9A34F',
        'soft-silver': '#B0B0B0',
        'ivory-white': '#F5F0E6',
      },
      fontFamily: {
        heading: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
}
