// eslint-disable-next-line no-undef
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,css,scss}'],
  // darkMode: 'media', // or 'media' or 'class'
  theme: {
    extend: {
      animation: {
        'fade-in': 'fade 250ms ease-out',
        'fade-out': 'fade-out 250ms ease-in forwards',
        'slide-in': 'slide 250ms ease-out',
        'slide-out': 'slide-out 250ms ease-in forwards',
      },
      keyframes: {
        fade: {from: {opacity: 0}},
        'fade-out': {to: {opacity: 0}},
        slide: {from: {transform: 'translateX(-100%)'}},
        'slide-out': {to: {transform: 'translateX(-100%)'}},
        typing: {
          '0%, 100%': {width: '0%'},
          '30%, 70%': {width: '100%'},
        },
        blink: {
          '0%': {
            opacity: 0,
          },
        },
        'rotate-loader': {
          '0%': {
            transform: 'rotate(0deg)',
            strokeDashoffset: '360%',
          },
          '100%': {
            transform: 'rotate(360deg)',
            strokeDashoffset: '-360%',
          },
        },
      },
      screens: {
        touch: {raw: 'only screen and (pointer: coarse)'},
      },
    },
  },
  // eslint-disable-next-line no-undef
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/typography')],
};
