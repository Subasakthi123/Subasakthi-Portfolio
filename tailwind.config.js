

export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],

  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Sora', 'Inter', 'sans-serif'],
      },

      colors: {
        ink: '#111111',
        silver: '#BFC3C9',
      },

      keyframes: {
        float: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },

        fadeUp: {
          from: {
            opacity: 0,
            transform: 'translateY(24px)',
          },
          to: {
            opacity: 1,
            transform: 'none',
          },
        },
      },

      animation: {
        float: 'float 6s ease-in-out infinite',
        fadeUp: 'fadeUp .7s ease both',
      },
    },
  },

  plugins: [],
}
