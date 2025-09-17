/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210 70% 50%)',
        accent: 'hsl(165 70% 50%)',
        success: 'hsl(140 70% 50%)',
        warning: 'hsl(35 70% 50%)',
        danger: 'hsl(0 70% 50%)',
        surface: 'hsl(0 0% 100%)',
        bg: 'hsl(210 30% 98%)',
        dark: {
          bg: 'hsl(220 13% 9%)',
          surface: 'hsl(220 13% 12%)',
          border: 'hsl(220 13% 18%)',
          text: 'hsl(220 9% 96%)',
          muted: 'hsl(220 9% 60%)'
        }
      },
      spacing: {
        sm: '0.5rem',
        md: '1rem',
        lg: '1.5rem'
      },
      borderRadius: {
        sm: '0.375rem',
        md: '0.5rem',
        lg: '0.75rem'
      },
      boxShadow: {
        card: '0 4px 12px hsla(0, 0%, 0%, 0.08)'
      }
    },
  },
  plugins: [],
  darkMode: 'class'
}