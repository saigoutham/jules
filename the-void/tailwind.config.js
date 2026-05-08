/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        void: '#000000',
        primary: '#000000',
        'on-primary': '#ffffff',
        surface: '#f9f9fb',
        'surface-container': '#eeeef0',
        'surface-container-lowest': '#ffffff',
        'outline-variant': '#cfc4c5',
      },
      fontFamily: {
        inter: ['Inter', 'sans-serif'],
      },
      fontSize: {
        'headline-lg': ['clamp(3rem, 8vw, 120px)', { lineHeight: '1.0', letterSpacing: '-0.05em', fontWeight: '900' }],
        'headline-md': ['clamp(2.5rem, 5vw, 80px)', { lineHeight: '1.1', letterSpacing: '-0.04em', fontWeight: '800' }],
        'headline-sm': ['clamp(2rem, 4vw, 48px)', { lineHeight: '1.2', letterSpacing: '-0.03em', fontWeight: '700' }],
        'body-lg': ['21px', { lineHeight: '1.5', letterSpacing: '-0.011em', fontWeight: '400' }],
        'body-md': ['17px', { lineHeight: '1.47', letterSpacing: '-0.022em', fontWeight: '400' }],
        'label-pill': ['14px', { lineHeight: '1', letterSpacing: '0.02em', fontWeight: '600' }],
      },
      spacing: {
        'stack-lg': '48px',
        'stack-md': '24px',
        'gutter': '32px',
        'section-h': '80px',
        'section-v': '160px',
        'max-width': '1440px',
      }
    },
  },
  plugins: [],
}
