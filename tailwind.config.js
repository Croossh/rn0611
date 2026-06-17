/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./App.{js,jsx,ts,tsx}', './src/**/*.{js,jsx,ts,tsx}'],
  darkMode: 'class',
  presets: [require('nativewind/preset')],
  theme: {
    extend: {
      colors: {
        app: {
          background: '#F6F7F9',
          border: '#D0D5DD',
          highlight: '#DCEBFF',
          input: '#F8FAFC',
          muted: '#667085',
          primary: '#2F80ED',
          primaryDark: '#1D4F8F',
          tab: '#E8EBF0',
          text: '#101828',
          textSecondary: '#344054',
        },
      },
      maxWidth: {
        phone: '390px',
      },
    },
  },
  plugins: [],
};
