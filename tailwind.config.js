/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // GreenLeaf Kerala brand colors from logo
        primary: {
          50: '#e6f4f1',
          100: '#cce9e3',
          200: '#99d3c7',
          300: '#66bdab',
          400: '#33a78f',
          500: '#2F7566',  // Main logo color
          600: '#265e52',
          700: '#1d463d',
          800: '#132f29',
          900: '#0a1714',
          950: '#050b0a',
        },
        leaf: {
          light: '#66bdab',
          DEFAULT: '#2F7566',  // Logo teal/dark green
          dark: '#1d463d',
        },
        earth: {
          light: '#d6d3d1',
          DEFAULT: '#78716c',
          dark: '#44403c',
        },
        sky: {
          light: '#e0f2fe',
          DEFAULT: '#0ea5e9',
          dark: '#0369a1',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 2px 15px -3px rgba(47, 117, 102, 0.1), 0 10px 20px -2px rgba(47, 117, 102, 0.05)',
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}
