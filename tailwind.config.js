/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        depth: {
          950: '#061A24',
          900: '#0B2836',
          800: '#0E3548',
        },
        current: {
          DEFAULT: '#1E88C7',
          light: '#4FB3E8',
          dark: '#0B4F6C',
        },
        conserve: {
          DEFAULT: '#2E9E5B',
          light: '#5CC98A',
          dark: '#1F7A44',
        },
        mist: '#F5FAFB',
        amber: {
          DEFAULT: '#E8A33D',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      backgroundImage: {
        'flow-gradient': 'linear-gradient(120deg, #061A24 0%, #0B4F6C 45%, #1E88C7 100%)',
      },
      keyframes: {
        flow: {
          '0%': { strokeDashoffset: '0' },
          '100%': { strokeDashoffset: '-200' },
        },
        scan: {
          '0%': { transform: 'translateY(-100%)', opacity: '0' },
          '10%': { opacity: '1' },
          '90%': { opacity: '1' },
          '100%': { transform: 'translateY(100%)', opacity: '0' },
        },
        ripple: {
          '0%': { transform: 'scale(0.9)', opacity: '0.6' },
          '100%': { transform: 'scale(2.4)', opacity: '0' },
        },
      },
      animation: {
        flow: 'flow 6s linear infinite',
        scan: 'scan 3.5s ease-in-out infinite',
        ripple: 'ripple 2.5s cubic-bezier(0.2,0.6,0.4,1) infinite',
      },
    },
  },
  plugins: [],
}
