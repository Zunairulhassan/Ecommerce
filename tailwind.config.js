/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // For React project structure
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors:{
        primary:'#ff5252'
      },
      background:{
        primary:'#ff5252'
      }
    },
  },
  plugins: [],
}

