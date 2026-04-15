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
          50: '#f0faf4',
          100: '#dcf4e6',
          200: '#bbe8ce',
          300: '#8dd5ae',
          400: '#58bc87',
          500: '#34a168',
          600: '#248052',
          700: '#1d6643',
          800: '#1a5137',
          900: '#17432e',
        },
        sage: {
          50: '#f6f9f7',
          100: '#e8f2ec',
          200: '#d2e6da',
          300: '#afd0bc',
          400: '#84b298',
          500: '#62947a',
          600: '#4d7861',
          700: '#3f6050',
          800: '#354f42',
          900: '#2d4238',
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['DM Sans', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 20px rgba(52, 161, 104, 0.08)',
        'card-hover': '0 8px 40px rgba(52, 161, 104, 0.16)',
      }
    },
  },
  plugins: [],
}
