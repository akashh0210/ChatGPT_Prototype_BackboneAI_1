/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: '#212121',
          secondary: '#171717',
          tertiary: '#2F2F3A',
          cardStart: '#2A2B32',
          cardEnd: '#25262C',
        },
        border: {
          card: '#353641',
          subtle: '#2D2D3A',
        },
        text: {
          primary: '#ECECF1',
          secondary: '#B4B4B4',
          muted: '#8A8A8A',
        },
        backbone: {
          green: '#10A37F',
          unverified: '#D97757',
          medium: '#E5A155',
          missing: '#5B8DBE',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
