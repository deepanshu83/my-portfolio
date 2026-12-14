import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    container: {
      center: true,
      padding: '1rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        surface: '#07122a',
        panel: '#0c1a2e',
        border: '#233145',
        primary: {
          DEFAULT: '#06b6d4',
          500: '#06b6d4',
          400: '#34d3e6',
        },
        accent: '#60a5fa',
        muted: '#94a3b8',
        sand: { DEFAULT: '#c2a577', light: '#e2cfa8' },
        rust: '#b8401a',
      },
      boxShadow: {
        soft: '0 18px 40px rgba(3, 6, 17, 0.45)',
        card: '0 6px 18px rgba(2,6,23,0.6)',
      },
    },
  },
  plugins: [],
};

export default config;
