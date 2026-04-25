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
        // Neutrals
        bg: 'var(--bg)',
        'bg-alt': 'var(--bg-alt)',
        surface: 'var(--surface)',
        'surface-alt': 'var(--surface-alt)',
        'surface-sink': 'var(--surface-sink)',
        hairline: 'var(--hairline)',
        'hairline-strong': 'var(--hairline-strong)',
        border: 'var(--border)',

        // Ink
        ink: {
          DEFAULT: 'var(--ink)',
          soft: 'var(--ink-soft)',
          muted: 'var(--ink-muted)',
          faint: 'var(--ink-faint)',
        },

        // Brand
        primary: {
          DEFAULT: 'var(--primary)',
          hover: 'var(--primary-hover)',
          deep: 'var(--primary-deep)',
          soft: 'var(--primary-soft)',
          softer: 'var(--primary-softer)',
        },
        cream: 'var(--cream)',

        // Semantic
        good: {
          DEFAULT: 'var(--good)',
          soft: 'var(--good-soft)',
          softer: 'var(--good-softer)',
        },
        warn: {
          DEFAULT: 'var(--warn)',
          soft: 'var(--warn-soft)',
          softer: 'var(--warn-softer)',
        },
        bad: {
          DEFAULT: 'var(--bad)',
          soft: 'var(--bad-soft)',
        },
        info: {
          DEFAULT: 'var(--info)',
          soft: 'var(--info-soft)',
        },
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'system-ui', 'sans-serif'],
        mono: [
          'var(--font-geist-mono)',
          'JetBrains Mono',
          'ui-monospace',
          'monospace',
        ],
      },
      borderRadius: {
        sm: 'var(--radius-sm)',
        md: 'var(--radius-md)',
        lg: 'var(--radius-lg)',
        xl: 'var(--radius-xl)',
        full: 'var(--radius-full)',
      },
      boxShadow: {
        soft: 'var(--shadow-soft)',
        lift: 'var(--shadow-lift)',
        pop: 'var(--shadow-pop)',
        focus: 'var(--shadow-focus)',
      },
      transitionDuration: {
        instant: '60ms',
        quick: '100ms',
        base: '160ms',
        expand: '220ms',
        reveal: '320ms',
        exit: '140ms',
      },
      transitionTimingFunction: {
        snap: 'cubic-bezier(.32,.72,0,1)',
        bounce: 'cubic-bezier(.16,.84,.44,1)',
        exit: 'cubic-bezier(.4,0,1,1)',
      },
    },
  },
  plugins: [],
};

export default config;
