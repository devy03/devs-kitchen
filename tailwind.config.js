import { fileURLToPath } from 'node:url'

// Resolved relative to this config file (not process.cwd()) so content
// scanning still works even if the dev server is launched from a parent
// directory with a --root flag.
const here = fileURLToPath(new URL('.', import.meta.url))

/** @type {import('tailwindcss').Config} */
export default {
  content: [`${here}index.html`, `${here}src/**/*.{js,ts,jsx,tsx}`],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      colors: {
        // Background / surface scale — dark espresso through elevated charcoal.
        cream: {
          50: '#1a1714', // card / header surface
          100: '#0f0d0b', // page background
          200: '#24201c', // elevated surface (icon wells, inputs)
          300: '#2e2822', // hover surface
        },
        // Text scale — inverted so the highest numbers (formerly "darkest")
        // are now the lightest, since most call sites read `text-cocoa-800`
        // for primary text and `text-cocoa-400` for muted text.
        cocoa: {
          50: '#1c1815',
          100: '#2a241f', // subtle borders
          200: '#3a332c', // card borders
          300: '#55493d',
          400: '#a8a29e', // muted text
          500: '#c9c2b8',
          600: '#d9d2c3', // secondary text
          700: '#ece6d9',
          800: '#f8f4ec', // primary text
          900: '#fffdf9',
        },
        // Primary accent — warm copper/orange.
        terracotta: {
          50: '#2a1a10',
          100: '#3a2414',
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#d97706',
          700: '#b45309',
        },
        // Secondary warm accent — muted gold, used for warnings/highlights.
        butter: {
          100: '#3a2f14',
          300: '#fde68a',
          400: '#fbbf24',
          500: '#f59e0b',
        },
        // Success / fresh accent.
        sage: {
          50: '#16201a',
          100: '#1c2b22',
          300: '#b7d0ba',
          400: '#84a98c',
          500: '#6b8f71',
          600: '#557159',
        },
        // Error / expired accent.
        tomato: {
          100: '#3a1f1c',
          300: '#f0a29b',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
        },
      },
      boxShadow: {
        soft: '0 2px 8px rgba(0, 0, 0, 0.35), 0 8px 24px rgba(0, 0, 0, 0.25)',
        softer: '0 1px 3px rgba(0, 0, 0, 0.3)',
        lifted: '0 16px 40px rgba(0, 0, 0, 0.5)',
        glow: '0 0 0 1px rgba(249, 115, 22, 0.4), 0 0 24px rgba(249, 115, 22, 0.25)',
      },
      borderRadius: {
        cozy: '1.25rem',
        'cozy-lg': '1.75rem',
      },
      keyframes: {
        'pop-in': {
          '0%': { opacity: 0, transform: 'scale(0.92) translateY(6px)' },
          '100%': { opacity: 1, transform: 'scale(1) translateY(0)' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-1deg)' },
          '50%': { transform: 'rotate(1deg)' },
        },
        steam: {
          '0%': { opacity: 0, transform: 'translateY(0) scaleX(1)' },
          '30%': { opacity: 0.6 },
          '100%': { opacity: 0, transform: 'translateY(-14px) scaleX(1.4)' },
        },
      },
      animation: {
        'pop-in': 'pop-in 0.25s ease-out',
        wiggle: 'wiggle 0.6s ease-in-out infinite',
        steam: 'steam 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
