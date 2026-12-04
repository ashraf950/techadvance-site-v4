/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FBF8F3',
        sand: { DEFAULT: '#F2EBE0', dark: '#E6DCCB' },
        ink: { DEFAULT: '#12233D', soft: '#3D4D66', mute: '#6E7B8F' },
        line: '#E7E0D4',
        azure: { DEFAULT: '#2F6FED', 600: '#2257C9', 100: '#D4E3FD', 50: '#EEF4FE' },
        coral: { DEFAULT: '#E07A5F', 600: '#C9604A', 100: '#F8DCD3', 50: '#FCEFEA' },
        sage: { DEFAULT: '#7FA89A', 600: '#5E8A7B', 100: '#D6E6E0', 50: '#EEF5F2' },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Fraunces', 'Georgia', 'serif'],
      },
      boxShadow: {
        soft: '0 1px 2px rgba(18,35,61,.04), 0 10px 30px -12px rgba(18,35,61,.12)',
        lift: '0 2px 6px rgba(18,35,61,.05), 0 30px 60px -24px rgba(18,35,61,.28)',
      },
      keyframes: {
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-14px)' } },
        spin: { to: { transform: 'rotate(360deg)' } },
        ring: { '0%': { transform: 'scale(.8)', opacity: '.7' }, '100%': { transform: 'scale(2.6)', opacity: '0' } },
        grain: {
          '0%,100%': { transform: 'translate(0,0)' }, '20%': { transform: 'translate(-3%,2%)' },
          '40%': { transform: 'translate(2%,-3%)' }, '60%': { transform: 'translate(-2%,3%)' }, '80%': { transform: 'translate(3%,-1%)' },
        },
      },
      animation: {
        marquee: 'marquee 45s linear infinite',
        float: 'float 7s ease-in-out infinite',
        'spin-slow': 'spin 50s linear infinite',
        ring: 'ring 2.6s cubic-bezier(0,0,.2,1) infinite',
        grain: 'grain 8s steps(6) infinite',
      },
    },
  },
  plugins: [],
}
