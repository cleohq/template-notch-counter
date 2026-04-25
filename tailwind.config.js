/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'warm-orange': '{{ACCENT_HEX}}',
        'slate-gray': '#4A5568',
        'off-white': '#F8F7F5',
        'dark-charcoal': '#1A1A1A',
        'medium-gray': '#6B7280',
        'light-gray': '#E5E7EB'
      },
      fontFamily: {
        'sans': ['Inter', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif']
      },
      fontSize: {
        '10xl': ['10rem', { lineHeight: '1' }],
        '11xl': ['12rem', { lineHeight: '1' }],
      }
    },
  },
  plugins: [],
};
