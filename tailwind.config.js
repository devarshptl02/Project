/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Syne', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace'],
      },
      colors: {
        cyan: { neon: '#00d4ff' },
        purple: { neon: '#7c3aed' },
        pink: { neon: '#ff0066' },
      },
      keyframes: {
        glitch1: {
          '0%, 100%': { clipPath: 'inset(0 0 98% 0)', transform: 'translate(-3px, 0)' },
          '20%': { clipPath: 'inset(20% 0 60% 0)', transform: 'translate(3px, 0)' },
          '40%': { clipPath: 'inset(50% 0 30% 0)', transform: 'translate(-2px, 0)' },
          '60%': { clipPath: 'inset(70% 0 10% 0)', transform: 'translate(2px, 0)' },
          '80%': { clipPath: 'inset(5% 0 80% 0)', transform: 'translate(-1px, 0)' },
        },
        glitch2: {
          '0%, 100%': { clipPath: 'inset(98% 0 0 0)', transform: 'translate(3px, 0)' },
          '20%': { clipPath: 'inset(60% 0 20% 0)', transform: 'translate(-3px, 0)' },
          '40%': { clipPath: 'inset(30% 0 50% 0)', transform: 'translate(2px, 0)' },
          '60%': { clipPath: 'inset(10% 0 70% 0)', transform: 'translate(-2px, 0)' },
          '80%': { clipPath: 'inset(80% 0 5% 0)', transform: 'translate(1px, 0)' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 20px #00d4ff, 0 0 40px rgba(0,212,255,0.3)' },
          '50%': { boxShadow: '0 0 40px #00d4ff, 0 0 80px rgba(0,212,255,0.6)' },
        },
        floatUpDown: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        spinReverse: {
          from: { transform: 'rotate(360deg)' },
          to: { transform: 'rotate(0deg)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        scrollPulse: {
          '0%, 100%': { transform: 'translateY(0)', opacity: '0.6' },
          '50%': { transform: 'translateY(8px)', opacity: '1' },
        },
        countUp: {
          from: { transform: 'translateY(8px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
      },
      animation: {
        glitch1: 'glitch1 2.5s infinite',
        glitch2: 'glitch2 2.5s infinite',
        gradientShift: 'gradientShift 4s ease infinite',
        pulseGlow: 'pulseGlow 2s ease-in-out infinite',
        floatUpDown: 'floatUpDown 3s ease-in-out infinite',
        spinSlow: 'spinSlow 6s linear infinite',
        spinReverse: 'spinReverse 9s linear infinite',
        fadeInUp: 'fadeInUp 0.8s ease forwards',
        scrollPulse: 'scrollPulse 2s ease-in-out infinite',
        countUp: 'countUp 0.35s ease forwards',
      },
    },
  },
  plugins: [],
}
