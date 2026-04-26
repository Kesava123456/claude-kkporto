/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'display': ['Clash Display', 'Syne', 'sans-serif'],
        'body': ['DM Sans', 'sans-serif'],
        'mono': ['JetBrains Mono', 'monospace'],
      },
      colors: {
        primary: '#0A0A0F',
        secondary: '#111118',
        accent: '#6C63FF',
        'accent-light': '#8B85FF',
        'accent-glow': '#6C63FF33',
        highlight: '#FF6B6B',
        teal: '#2DD4BF',
        gold: '#F59E0B',
        surface: '#1A1A24',
        border: '#2A2A38',
        'text-primary': '#F0F0FF',
        'text-secondary': '#9090B0',
        'text-muted': '#505068',
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-slow': 'pulse 4s ease-in-out infinite',
        'gradient': 'gradient 8s ease infinite',
        'slide-up': 'slideUp 0.6s ease forwards',
        'fade-in': 'fadeIn 0.8s ease forwards',
        'glow': 'glow 2s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        slideUp: {
          from: { opacity: 0, transform: 'translateY(30px)' },
          to: { opacity: 1, transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: 0 },
          to: { opacity: 1 },
        },
        glow: {
          from: { boxShadow: '0 0 20px #6C63FF40' },
          to: { boxShadow: '0 0 60px #6C63FF80, 0 0 100px #6C63FF30' },
        }
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'mesh': 'radial-gradient(at 40% 20%, #6C63FF22 0px, transparent 50%), radial-gradient(at 80% 0%, #2DD4BF11 0px, transparent 50%), radial-gradient(at 0% 50%, #FF6B6B11 0px, transparent 50%)',
      }
    },
  },
  plugins: [],
}
