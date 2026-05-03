import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'brand-green': '#83bd81',
        'brand-green-dark': '#6aad68',
        'brand-green-light': '#e8f5e7',
        'brand-navy': '#404e5e',
        'brand-navy-dark': '#2e3a48',
        'brand-navy-light': '#eef1f5',
        'brand-bg': '#f7fbf7',
        'brand-text': '#1a2535',
        'brand-muted': '#5c6e7e',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      animation: {
        'slat-open': 'slatOpen 1.2s ease-out forwards',
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      },
      keyframes: {
        slatOpen: {
          '0%': { transform: 'rotateX(0deg)', opacity: '0.3' },
          '100%': { transform: 'rotateX(75deg)', opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      backgroundImage: {
        'slat-pattern': 'repeating-linear-gradient(0deg, transparent, transparent 9px, rgba(64,78,94,0.05) 9px, rgba(64,78,94,0.05) 11px)',
        'slat-green': 'repeating-linear-gradient(0deg, transparent, transparent 9px, rgba(131,189,129,0.08) 9px, rgba(131,189,129,0.08) 11px)',
      },
    },
  },
  plugins: [],
};

export default config;
