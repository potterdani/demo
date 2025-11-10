/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-dark': '#1A1A1A',
        'brand-light': '#F5F5F5',
        'brand-accent': '#5D6A5E',
        'brand-grad-1': '#C6BBD1',
        'brand-grad-2': '#CBCBD7',
        'brand-grad-3': '#D5BDCB',
      },
      fontFamily: {
        heading: ['Montserrat', 'sans-serif'],
        body: ['Lora', 'serif'],
      },
      animation: {
        'moving-gradient': 'moving-gradient 4s ease infinite',
      },
      keyframes: {
        'moving-gradient': {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        }
      }
    }
  },
  plugins: [],
}
