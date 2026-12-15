/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/app/**/*.{js,jsx}',
    './src/components/**/*.{js,jsx}',
    './src/data/**/*.{js,jsx}',
    './src/lib/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#00923F',
          'green-dark': '#007532',
          blue: '#3163FF',
          'blue-dark': '#224CD6',
          gold: '#F1DF9C',
          'gold-deep': '#D8BC5E',
        },
        navy: {
          950: '#07122B',
          900: '#0B1B3F',
          800: '#112554',
          700: '#1B346E',
          600: '#2B4A8E',
        },
      },
      backgroundImage: {
        'brand-gradient': 'linear-gradient(to right, #00923F, #3163FF)',
        'brand-gradient-hover': 'linear-gradient(to right, #007E36, #2454E8)',
        'navy-radial': 'radial-gradient(circle at top right, #16326E 0%, #0B1B3F 62%)',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        heading: ['var(--font-poppins)', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        card: '14px',
        panel: '18px',
      },
      boxShadow: {
        card: '0 6px 24px -6px rgba(11, 27, 63, 0.08)',
        'card-hover': '0 14px 32px -10px rgba(11, 27, 63, 0.14)',
        header: '0 4px 20px -4px rgba(11, 27, 63, 0.08)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        fadeSlideUp: {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 38s linear infinite',
        'fade-slide-up': 'fadeSlideUp 0.45s ease-out forwards',
      },
    },
  },
  plugins: [],
};
