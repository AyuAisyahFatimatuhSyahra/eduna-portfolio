/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        edBlue: '#246AFE',
        edYellow: '#FFBA08',
        edDark: '#0B0A0A',
        edLight: '#EBF0FE',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(24px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        cardSwing: {
          '0%, 100%': { transform: 'translateX(-10px) rotate(-4deg)' },
          '50%': { transform: 'translateX(10px) rotate(2deg)' },
        },
    
      },
      animation: {
        floatSlow: 'float 6s ease-in-out infinite',
        cardSwing: 'cardSwing 4s ease-in-out infinite',
        fadeUp: 'fadeUp 0.7s ease-out forwards',
      },
    },
  },
  plugins: [],
}