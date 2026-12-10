/** @type {import('tailwindcss').Config} */

module.exports = {
  content: [
    './app/**/*.{js,jsx,ts,tsx}',
    './components/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Paleta Blindar Vidros
        azul: '#123D5A',       // Azul arquitetônico
        grafite: '#171A1D',    // Grafite profundo
        champagne: '#C6B38A',  // Champagne metálico
        prata: '#C8CDD2',      // Prata cromada
        carvao: '#292D30',     // Carvão
        mineral: '#F4F1EB',    // Branco mineral

        // Cores antigas, mantidas para os componentes que ainda as usam
        primary: '#CC0000',
        secondary: '#1A1A1A',
        background: '#F5F5F5',
        text: '#1A1A1A',
      },
      fontFamily: {
        display: ['var(--font-display)', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
      },
      keyframes: {
        marquee: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        sheen: {
          '0%': { transform: 'translateX(-140%) skewX(-18deg)' },
          '60%, 100%': { transform: 'translateX(320%) skewX(-18deg)' },
        },
        'fade-up': {
          from: { opacity: '0', transform: 'translateY(16px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 45s linear infinite',
        float: 'float 9s ease-in-out infinite',
        sheen: 'sheen 7s ease-in-out infinite',
        'fade-up': 'fade-up 0.7s cubic-bezier(0.2, 0.7, 0.2, 1) both',
      },
      screens: {
        xs: '375px', // iPhone
        sm: '412px',
        md: '768px', // tablet
        lg: '1024px',
        xl: '1536px',
      },
    },
  },
  plugins: [
    function ({ addUtilities }) {
      addUtilities({
        '.no-scrollbar': {
          '&::-webkit-scrollbar': {
            display: 'none',
          },
          '-ms-overflow-style': 'none',
          'scrollbar-width': 'none',
        },
      })
    },
  ],
}
