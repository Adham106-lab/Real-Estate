/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        surface: 'var(--color-surface)',
        ink: 'var(--color-ink)',
        'on-primary': 'var(--color-on-primary)',
      },
      fontFamily: { serif: ['var(--font-serif)'], sans: ['var(--font-sans)'] },
    },
  },
  plugins: [],
};
