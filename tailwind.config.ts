import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        glow: '0 0 0 1px rgba(96,165,250,0.15), 0 20px 60px rgba(15,23,42,0.35)',
      },
    },
  },
  plugins: [],
};

export default config;
