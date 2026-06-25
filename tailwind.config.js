/** @type {import('tailwindcss').Config} */
// Brand design tokens live here. Adjust the palette/fonts once and the whole
// site updates — do NOT scatter raw colour values across components.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep forest green — primary brand colour
        forest: {
          50: '#f1f6f2',
          100: '#dce9de',
          200: '#bad4bf',
          300: '#8fb797',
          400: '#5f956b',
          500: '#3f774c',
          600: '#2f5e3b',
          700: '#274c31',
          800: '#213d2a',
          900: '#1c3324',
          950: '#0e1c13',
        },
        // Muted sage green — secondary / supporting
        sage: {
          50: '#f5f7f2',
          100: '#e7ede0',
          200: '#d0dcc3',
          300: '#b0c39c',
          400: '#90a877',
          500: '#738c59',
          600: '#5a6f45',
          700: '#475838',
          800: '#3b4830',
          900: '#333d2b',
        },
        // Turmeric gold — accent
        turmeric: {
          50: '#fdf8ed',
          100: '#f9ecca',
          200: '#f2d791',
          300: '#ebbd57',
          400: '#e5a531',
          500: '#d68a1f',
          600: '#bd6c19',
          700: '#9d4f18',
          800: '#803e1a',
          900: '#6a3419',
        },
        // Warm cream / sand neutrals
        cream: '#faf6ee',
        sand: '#efe6d4',
        beige: '#e3d6bf',
        // Charcoal text
        charcoal: {
          DEFAULT: '#2b2a26',
          light: '#4a4843',
          muted: '#6e6b63',
        },
      },
      fontFamily: {
        // Elegant serif/display for headings
        serif: ['"Fraunces"', 'Georgia', 'Cambria', 'serif'],
        // Highly readable modern sans for body
        sans: ['"Inter"', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
      },
      boxShadow: {
        soft: '0 4px 20px -8px rgba(33, 61, 42, 0.18)',
        card: '0 10px 40px -16px rgba(33, 61, 42, 0.22)',
        lift: '0 18px 50px -20px rgba(33, 61, 42, 0.30)',
      },
      backgroundImage: {
        'hero-fade': 'linear-gradient(180deg, rgba(28,51,36,0) 0%, rgba(28,51,36,0.55) 100%)',
        'leaf-grad': 'linear-gradient(135deg, #2f5e3b 0%, #3f774c 100%)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
        'fade-in': 'fade-in 0.4s ease-out both',
      },
      maxWidth: {
        prose: '68ch',
      },
    },
  },
  plugins: [],
}
