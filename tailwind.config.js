/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#050505",
        primary: "#7B61FF",
        secondary: "#4F7FFF",
        foreground: "#FFFFFF",
      },
      backgroundImage: {
        'glow-primary': "radial-gradient(circle, rgba(123, 97, 255, 0.4) 0%, rgba(123, 97, 255, 0) 70%)",
        'glow-secondary': "radial-gradient(circle, rgba(79, 127, 255, 0.4) 0%, rgba(79, 127, 255, 0) 70%)",
      }
    },
  },
  plugins: [],
}
