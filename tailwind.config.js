/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#087F8C',
          light: '#0AA5B7',
          dark: '#065F69',
          hover: '#076D78'
        },
        secondary: {
          DEFAULT: '#E8F7F5',
          light: '#F2FAF9',
          dark: '#C8EDE8',
        },
        navy: {
          DEFAULT: '#172B3A',
          light: '#233F53',
          dark: '#0D1A23',
          muted: '#4B5E6D'
        },
        accent: {
          DEFAULT: '#D6A85F',
          light: '#E2BD7E',
          dark: '#B78C47'
        }
      },
      fontFamily: {
        heading: ['Poppins', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(8, 127, 140, 0.08)',
        'card': '0 10px 30px -4px rgba(23, 43, 58, 0.06), 0 4px 12px -2px rgba(23, 43, 58, 0.04)',
        'hover': '0 20px 35px -4px rgba(8, 127, 140, 0.15), 0 8px 16px -4px rgba(23, 43, 58, 0.06)',
        'gold': '0 4px 20px -2px rgba(214, 168, 95, 0.25)',
      }
    },
  },
  plugins: [],
}
