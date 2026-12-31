/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#15181F',
        muted: '#596074',
        line: '#DFE3EC',
        /** Pale section background. */
        ground: '#F4F6FB',
        // The only accent. Reserved for things you can act on, or that respond to you.
        navy: {
          DEFAULT: '#1C2F70',
          deep: '#12204F',
          tint: '#EEF1F9',
        },
        // Only LifeCarousel uses these names. It isn't on the page at the moment.
        surface: '#FFFFFF',
        foreground: '#15181F',
        border: '#DFE3EC',
        accent: '#1C2F70',
      },
      fontFamily: {
        sans: ['"Schibsted Grotesk Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '70rem',
        prose: '42rem',
      },
    },
  },
  plugins: [],
};
