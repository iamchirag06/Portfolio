/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#2563EB", // A nice professional blue
        dark: "#0F172A",    // Dark background
        light: "#F8FAFC"    // Light text
      }
    },
  },
  plugins: [],
}