/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1440px',
      },
    },
    extend: {
      colors: {
        surface: {
          DEFAULT: '#000000',
          card: '#111111',
          elevated: '#1A1A1A',
          border: '#333333',
        },
        text: {
          primary: '#E4E4E7',
          secondary: '#A1A1AA',
          muted: '#52525B',
        },
        accent: {
          DEFAULT: '#FF3B30',
          hover: '#D12E26',
          subtle: 'rgba(255, 59, 48, 0.15)',
        },
        border: '#333333',
        background: '#000000',
        foreground: '#E4E4E7',
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'Helvetica', 'Arial', 'sans-serif'],
        mono: ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      fontSize: {
        display: ['72px', { lineHeight: '1.1', letterSpacing: '-0.02em', fontWeight: '700' }],
        'heading-l': ['48px', { lineHeight: '1.2', letterSpacing: '-0.01em', fontWeight: '700' }],
        'heading-m': ['32px', { lineHeight: '1.3', letterSpacing: '-0.01em', fontWeight: '500' }],
        'heading-s': ['24px', { lineHeight: '1.3', fontWeight: '500' }],
        'body-l': ['20px', { lineHeight: '1.6', fontWeight: '400' }],
        'body-m': ['16px', { lineHeight: '1.5', fontWeight: '400' }],
        caption: ['12px', { lineHeight: '1.4', letterSpacing: '0.05em', fontWeight: '400' }],
      },
      spacing: {
        xs: '8px',
        s: '16px',
        m: '32px',
        l: '64px',
        xl: '128px',
      },
      borderRadius: {
        none: '0px',
        sm: '2px',
      },
      transitionDuration: {
        fast: '150ms',
        normal: '300ms',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
