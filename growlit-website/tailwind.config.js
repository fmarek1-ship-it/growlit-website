/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'grow': {
          DEFAULT: '#17BC35',
          light: '#22D746',
          dark: '#0F8A26',
          50: '#E8FBE9',
          100: '#D0F7D4',
          200: '#A1EFAA',
          300: '#72E77F',
          400: '#43DF55',
          500: '#17BC35',
          600: '#129929',
          700: '#0D751F',
          800: '#085214',
          900: '#042E0A',
        },
        'lit': {
          DEFAULT: '#2B9FE8',
          light: '#4FB5F0',
          dark: '#1A7FC4',
        },
        'dark': {
          DEFAULT: '#0D0D0D',
          50: '#1A1A1A',
          100: '#252525',
          200: '#303030',
          300: '#3D3D3D',
          400: '#525252',
          500: '#737373',
          600: '#8A8A8A',
          700: '#A3A3A3',
          800: '#BDBDBD',
          900: '#E5E5E5',
        }
      },
      fontFamily: {
        'display': ['Clash Display', 'Inter', 'sans-serif'],
        'body': ['Satoshi', 'Inter', 'sans-serif'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'float-delayed': 'float 6s ease-in-out 1s infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'shimmer': 'shimmer 2s linear infinite',
        'slide-up': 'slideUp 0.6s ease-out forwards',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
        'scroll-indicator': 'scrollIndicator 2s ease-in-out infinite',
        'gradient-x': 'gradient-x 15s ease infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(23, 188, 53, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(23, 188, 53, 0.6)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        slideUp: {
          '0%': { transform: 'translateY(60px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        scaleIn: {
          '0%': { transform: 'scale(0.9)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        scrollIndicator: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.5' },
          '50%': { transform: 'translateY(10px)', opacity: '1' },
        },
        'gradient-x': {
          '0%, 100%': { 'background-position': '0% 50%' },
          '50%': { 'background-position': '100% 50%' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'mesh-gradient': 'linear-gradient(135deg, #0D0D0D 0%, #171717 50%, #0D0D0D 100%)',
      },
    },
  },
  plugins: [],
}
