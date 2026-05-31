/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ['class'],
  content: [
    './pages/**/*.{ts,tsx,jsx,js}',
    './components/**/*.{ts,tsx,jsx,js}',
    './app/**/*.{ts,tsx,jsx,js}',
    './src/**/*.{ts,tsx,jsx,js}',
  ],
  theme: {
    container: {
      center: true,
      padding: '2rem',
      screens: {
        '2xl': '1400px',
      },
    },
    extend: {
      colors: {
        border: '#2c2c2e',
        input: '#2c2c2e',
        ring: '#FF3B30',
        background: '#000000',
        foreground: '#ffffff',
        primary: {
          DEFAULT: '#FF3B30',
          foreground: '#ffffff',
        },
        secondary: {
          DEFAULT: '#1c1c1e',
          foreground: '#ffffff',
        },
        accent: {
          DEFAULT: '#FF3B30',
          foreground: '#ffffff',
        },
        muted: {
          DEFAULT: '#2c2c2e',
          foreground: '#8e8e93',
        },
        popover: {
          DEFAULT: '#1c1c1e',
          foreground: '#ffffff',
        },
        card: {
          DEFAULT: '#1c1c1e',
          foreground: '#ffffff',
        },
      },
      borderRadius: {
        lg: '0.5rem',
        md: '0.375rem',
        sm: '0.25rem',
      },
      keyframes: {
        'accordion-down': {
          from: { height: 0 },
          to: { height: 'var(--radix-accordion-content-height)' },
        },
        'accordion-up': {
          from: { height: 'var(--radix-accordion-content-height)' },
          to: { height: 0 },
        },
      },
      animation: {
        'accordion-down': 'accordion-down 0.2s ease-out',
        'accordion-up': 'accordion-up 0.2s ease-out',
      },
    },
  },
  plugins: [require('tailwindcss-animate')],
}
