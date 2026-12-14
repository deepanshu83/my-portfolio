import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['var(--font-serif)', 'ui-serif', 'Georgia', 'serif'],
        mono: ['var(--font-mono)', 'ui-monospace', 'monospace'],
      },
      colors: {
        ink: { DEFAULT: '#0a0806', 800: '#110d0a', 700: '#17120e', 600: '#211a14' },
        cream: '#f4ede4',
        sand: { DEFAULT: '#c2a577', light: '#e2cfa8', dark: '#8f7650' },
        rust: { DEFAULT: '#b8401a', light: '#e0714a' },
        // legacy aliases so older classes still look on-brand
        primary: { DEFAULT: '#c2a577', 400: '#e2cfa8', 500: '#c2a577' },
        accent: '#b8401a',
      },
      boxShadow: {
        soft: '0 24px 60px -20px rgba(0,0,0,0.6)',
        card: '0 10px 30px -12px rgba(0,0,0,0.6)',
        glow: '0 20px 60px -15px rgba(194,165,119,0.45)',
      },
    },
  },
  plugins: [],
};

export default config;
