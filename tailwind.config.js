/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#EEF4F0',
        surface: '#FFFFFF',
        foreground: '#13271F',
        muted: '#4C6158',
        border: '#D5DFD9',
        accent: '#0F4636',
        pine: {
          DEFAULT: '#0F4636',
          deep: '#0A3327',
          tint: '#BCD3C8',
          ink: '#06201A',
        },
        // Career timeline categories. Checked together for colour-blind separation on pine.
        industry: '#CB9000',
        degree: '#4F97E6',
        campus: '#D9628F',
      },
      fontFamily: {
        sans: ['"Mona Sans Variable"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        content: '78rem',
        prose: '42rem',
      },
    },
  },
  plugins: [],
};
