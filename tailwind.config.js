/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: 'rgb(var(--color-primary) / <alpha-value>)',
          light: 'rgb(var(--color-primary-light) / <alpha-value>)',
          dark: 'rgb(var(--color-primary-dark) / <alpha-value>)',
        },
        steel: {
          DEFAULT: '#4a5568',
          light: '#718096',
          dark: '#2d3748',
        },
        accent: {
          DEFAULT: 'rgb(var(--color-accent) / <alpha-value>)',
          light: 'rgb(var(--color-accent-light) / <alpha-value>)',
          dark: 'rgb(var(--color-accent-dark) / <alpha-value>)',
        },
        surface: {
          light: '#f7fafc',
          dark: '#0a1929',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['Roboto Mono', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        card: '0 1px 2px rgba(19,45,70,.04), 0 8px 24px -12px rgba(19,45,70,.12)',
        'card-hover': '0 2px 4px rgba(19,45,70,.05), 0 24px 48px -16px rgba(19,45,70,.22)',
      },
      keyframes: {
        fadeCarousel: {
          '0%': { opacity: 0 },
          '100%': { opacity: 1 },
        },
      },
      animation: {
        fadeCarousel: 'fadeCarousel 1.2s ease-in-out',
      },
    },
  },
  plugins: [],
}
