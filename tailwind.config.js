/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#6C5CE7', // Violeta Digital
          50: '#F9F7F2', // Crema Suave
          100: '#e8e5ff',
          200: '#d4ceff',
          300: '#b5abff',
          400: '#8f7fff',
          500: '#6C5CE7', // Violeta Digital
          600: '#5a4dd4',
          700: '#4a3bb8',
          800: '#3e3296',
          900: '#352e7a',
        },
        sage: {
          DEFAULT: '#5E8C61', // Verde Salvia
          50: '#F9F7F2', // Crema Suave
          100: '#dceee0',
          200: '#bcdcc2',
          300: '#8fc299',
          400: '#5E8C61', // Verde Salvia
          500: '#4d7550',
          600: '#3d5e40',
          700: '#324c35',
          800: '#2a3f2d',
          900: '#243527',
        },
        cream: {
          DEFAULT: '#F9F7F2', // Crema Suave
        },
        charcoal: {
          DEFAULT: '#2D3436', // Carbón Profundo
          50: '#f5f5f5',
          100: '#e0e0e0',
          200: '#bdbdbd',
          300: '#9e9e9e',
          400: '#757575',
          500: '#616161',
          600: '#424242',
          700: '#2D3436', // Carbón Profundo
          800: '#212121',
          900: '#1a1a1a',
        },
      },
    },
  },
  plugins: [],
}


