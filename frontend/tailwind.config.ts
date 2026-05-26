import type { Config } from 'tailwindcss';

export default {
  content: ['./index.html', './src/**/*.{vue,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Primary corporate navy palette
        navy: '#0E2A52',
        'navy-dark': '#081A36',
        'navy-light': '#3F6CA6',
        slate: '#3F4A5C',
        mist: '#8390A6',
        cloud: '#F6F8FB',
        line: '#E5EBF1',

        // Backwards-compatible aliases so existing utility classes keep rendering
        paper: '#FFFFFF',
        cream: '#FFFFFF',
        ink: '#081A36',
        clay: '#0E2A52',
        indigo: '#3F6CA6',
        ochre: '#0E2A52',
      },
      fontFamily: {
        display: ['"Manrope"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['"Manrope"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Manrope"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 24px -12px rgba(8, 26, 54, 0.18)',
        'card-hover': '0 18px 40px -20px rgba(8, 26, 54, 0.28)',
        nav: '0 4px 24px -16px rgba(8, 26, 54, 0.22)',
      },
    },
  },
  plugins: [],
} satisfies Config;
