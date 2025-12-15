/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{html,tsx}'
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Montserrat']
      },
      colors: {
        primary: '#B601FF'
      },
      background: {
      },
      backgroundImage: {
        'back': 'url("/images/background.webp")',
        'primary-gradient': 'linear-gradient(135deg, #B601FF 0%, #B10D25 100%)'
      },
      boxShadow: {
        'primary': '0 0 .875rem 0 #B601FF'
      }
    },
  },
  plugins: [
    require('tailwindcss-animated')
  ],
}

