/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"], // Ensures Tailwind scans your files for classes
  theme: {
    extend: {
      backgroundSize: {
        '200%': '200% 200%', // Extends background size to enable smooth animation
      },
      keyframes: {
        gradient: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
      },
      animation: {
        gradient: 'gradient 3s ease infinite', // Creates the custom animation
      },
    },
  },
  plugins: [],
};
