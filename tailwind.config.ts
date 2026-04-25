import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './lib/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: '#f5f5f7',
          100: '#e9eaee',
          200: '#cdcfd7',
          300: '#a4a8b6',
          400: '#74798c',
          500: '#4d5266',
          600: '#373b4b',
          700: '#272a36',
          800: '#181a23',
          900: '#0c0d12',
          950: '#06070a',
        },
        sky: {
          50: '#eef6ff',
          100: '#d9eaff',
          200: '#bcd9ff',
          300: '#8ec1ff',
          400: '#599fff',
          500: '#3a81ff',
          600: '#2563eb',
          700: '#1f4dcc',
          800: '#1d409e',
          900: '#1d3a7d',
        },
        plum: {
          50: '#faf5ff',
          100: '#f3e9ff',
          200: '#e7d3ff',
          300: '#d3aeff',
          400: '#b87cff',
          500: '#9c4dff',
          600: '#8730e6',
          700: '#7224bf',
          800: '#5e1f9c',
          900: '#4d1c7d',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-grotesk)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'fade-in': 'fadeIn 0.4s ease-out',
        'slide-up': 'slideUp 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        'pulse-soft': 'pulseSoft 2.4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(8px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '0.55' },
          '50%': { opacity: '1' },
        },
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(58, 129, 255, 0.25), 0 8px 32px -8px rgba(58, 129, 255, 0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
