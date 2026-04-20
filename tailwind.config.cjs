/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./**/*.html", "./cookie-consent.js"],
  theme: {
    extend: {
      colors: {
        "fiat-bordo": "#963720",
        "fiat-red": "#dc2626",
        "fiat-red-dark": "#b91c1c",
        "fiat-black": "#000000",
        "fiat-white": "#ffffff"
      },
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
        "fiat-advert": ["Arial Black", "Helvetica Bold", "sans-serif"]
      }
    }
  }
};

