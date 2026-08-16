/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: '#07070b',
          soft: '#0c0d13',
          panel: '#101119',
          line: '#1c1e29',
        },
        steel: {
          100: '#f3f4f7',
          200: '#e3e5ea',
          300: '#c7ccd6',
          400: '#a3a9b8',
          500: '#7c8296',
          600: '#5c6175',
        },
        azure: {
          400: '#5b8cff',
          500: '#2f6fed',
          600: '#1e54c8',
          700: '#153e97',
          900: '#0d2557',
        },
      },
      fontFamily: {
        display: ['var(--font-display)'],
        body: ['var(--font-body)'],
        mono: ['var(--font-mono)'],
      },
      backgroundImage: {
        'grid-blueprint':
          'linear-gradient(rgba(91,140,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(91,140,255,0.07) 1px, transparent 1px)',
        'metal-gradient':
          'linear-gradient(180deg, #f3f4f7 0%, #c7ccd6 45%, #7c8296 100%)',
        'blue-gradient': 'linear-gradient(180deg, #5b8cff 0%, #1e54c8 100%)',
        'silver-to-blue': 'linear-gradient(90deg, #e3e5ea 0%, #a3a9b8 30%, #5b8cff 75%, #2f6fed 100%)',
      },
      boxShadow: {
        glow: '0 0 40px rgba(47,111,237,0.25)',
        'glow-sm': '0 0 20px rgba(47,111,237,0.18)',
        panel: '0 1px 0 rgba(255,255,255,0.04) inset, 0 24px 60px -20px rgba(0,0,0,0.6)',
      },
      keyframes: {
        rise: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseLine: {
          '0%,100%': { opacity: '0.35' },
          '50%': { opacity: '1' },
        },
        floaty: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
      animation: {
        rise: 'rise 0.7s cubic-bezier(0.16,1,0.3,1) both',
        pulseLine: 'pulseLine 3s ease-in-out infinite',
        floaty: 'floaty 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
