import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#141210',
        parchment: '#f6f1e9',
        stone: '#ded4c1',
        emerald: {
          DEFAULT: '#0b5e46',
          light: '#136b52',
          dark: '#073d2e',
        },
        ruby: {
          DEFAULT: '#7a1f2b',
          light: '#8f2836',
        },
        sapphire: {
          DEFAULT: '#1f3a63',
          light: '#2b4d80',
        },
        gold: {
          DEFAULT: '#b3892f',
          light: '#c9a45c',
          dark: '#8f6b1f',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 40px -12px rgba(20, 18, 16, 0.25)',
      },
    },
  },
  plugins: [],
};

export default config;
