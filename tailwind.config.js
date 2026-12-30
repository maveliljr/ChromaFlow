/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#13161F',
        card: '#1C202B',
        'card-low': '#161923',
        'card-high': '#252A38',
        border: '#2A303E',
        'border-bright': '#3A4256',
        ink: '#F3F4F6',
        muted: '#8B95A5',
        accent: '#7C3AED',
        'accent-hover': '#6D28D9',
        'accent-soft': '#EDE9FE',
        ok: '#22C55E',
        danger: '#EF4444',
      },
      fontFamily: {
        sans: [
          'Inter',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          'sans-serif',
        ],
        mono: [
          '"JetBrains Mono"',
          'ui-monospace',
          'SFMono-Regular',
          'Menlo',
          'Consolas',
          'monospace',
        ],
      },
    },
  },
  plugins: [],
};
