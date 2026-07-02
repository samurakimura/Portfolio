/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  safelist: [
    'text-coral', 'text-violet', 'text-lime',
    'border-coral', 'border-violet', 'border-lime',
    'bg-coral', 'bg-violet', 'bg-lime'
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FFFDFA',
        paper2: '#FFF6EC',
        ink: '#251F33',
        inkSoft: '#7A7288',
        coral: '#FF5A36',
        coralSoft: '#FFE4D8',
        violet: '#7B5CFA',
        violetSoft: '#ECE7FF',
        lime: '#C6F135',
        limeSoft: '#F2FBD4',
        line: '#F0E6D8',
        white: '#FFFFFF'
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'serif'],
        body: ['"Manrope"', 'sans-serif'],
        mono: ['"Space Mono"', 'monospace']
      },
      boxShadow: {
        soft: '0 2px 16px rgba(37,31,51,0.05)',
        card: '0 8px 30px rgba(37,31,51,0.07)',
        lift: '0 16px 40px rgba(37,31,51,0.12)'
      },
      backgroundImage: {
        dots: 'radial-gradient(rgba(36,28,51,0.08) 1px, transparent 1px)',
        aurora:
          'radial-gradient(50% 40% at 15% 10%, rgba(255,90,54,0.10) 0%, transparent 70%), radial-gradient(45% 35% at 85% 15%, rgba(123,92,250,0.10) 0%, transparent 70%), radial-gradient(40% 30% at 50% 100%, rgba(198,241,53,0.14) 0%, transparent 70%)'
      },
      backgroundSize: {
        dots: '20px 20px'
      }
    }
  },
  plugins: []
};
