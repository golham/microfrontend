/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        accent: 'var(--color-primary)',
        surface: 'var(--color-surface)',
        elevated: 'var(--color-surface-elevated)',
        border: 'var(--color-border)',
        primary: 'var(--color-text)',
        muted: 'var(--color-text-muted)',
      },
      spacing: {
        rail: 'var(--rail-width)',
        sidebar: 'var(--sidebar-width)',
      },
    },
  },
  plugins: [],
};
