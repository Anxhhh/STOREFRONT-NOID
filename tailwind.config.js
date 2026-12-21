/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        noid: {
          black: '#000000',
          bg: '#050506',
          surface: '#0C0C0E',
          card: '#111114',
          cardHover: '#17171B',
          elevated: '#1B1B20',
          border: 'rgba(255, 255, 255, 0.09)',
          borderStrong: 'rgba(255, 255, 255, 0.16)',
          red: '#E51937',
          redBright: '#FF2442',
          redDark: '#B31229',
          redGlow: 'rgba(229, 25, 55, 0.28)',
          redSoft: 'rgba(229, 25, 55, 0.12)',
          green: '#22C55E',
          greenSoft: 'rgba(34, 197, 94, 0.18)',
          greenText: '#4ADE80',
          amber: '#FACC15',
          text: '#FFFFFF',
          secondary: '#B4B4BC',
          muted: '#8F8F99',
        },
      },
      fontFamily: {
        display: ['"Unbounded"', '"Space Grotesk"', 'system-ui', 'sans-serif'],
        heading: ['"Space Grotesk"', '"Inter"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        'noid-glow': '0 0 32px -6px rgba(229, 25, 55, 0.45)',
        'noid-glow-sm': '0 0 18px -4px rgba(229, 25, 55, 0.35)',
        'noid-card': '0 10px 30px -10px rgba(0, 0, 0, 0.75)',
        'noid-pill': '0 4px 20px rgba(229, 25, 55, 0.35)',
      },
      borderRadius: {
        '2xl': '18px',
        '3xl': '24px',
      },
      backgroundImage: {
        'noid-radial': 'radial-gradient(circle at 75% 30%, rgba(229, 25, 55, 0.22), transparent 55%)',
        'noid-orbit-card': 'linear-gradient(135deg, #16090C 0%, #0A0A0D 45%, #120609 100%)',
        'noid-newsletter': 'linear-gradient(120deg, rgba(229,25,55,0.22) 0%, rgba(16,12,14,0.98) 50%, rgba(229,25,55,0.16) 100%)',
      },
      keyframes: {
        pulseGlow: {
          '0%, 100%': { opacity: '0.55', transform: 'scale(1)' },
          '50%': { opacity: '0.95', transform: 'scale(1.03)' },
        },
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
      animation: {
        'pulse-glow': 'pulseGlow 3.2s ease-in-out infinite',
        'float-slow': 'floatSlow 4.5s ease-in-out infinite',
        marquee: 'marquee 26s linear infinite',
      },
    },
  },
  plugins: [],
}
