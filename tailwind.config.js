/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,ts,jsx,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        aether: {
          void: '#07090E', ink: '#0D1017', dusk: '#131720', shadow: '#1A1F2E',
          stone: '#2E3347', pewter: '#4A5068', silver: '#8892A8', mist: '#B8C2D4',
          pearl: '#D8DFE8', white: '#F2F4F8',
          frost: '#A8C8DC', ice: '#C4DAEC', glacier: '#E0EEF8',
          lilac: '#8B7FA8', lavender: '#B4AACB', bloom: '#D4CEEA',
          signal: '#C8A8D4', aurora: '#A8D4C8',
        },
      },
      fontFamily: {
        display:   ['"Cormorant Garamond"', 'Georgia', 'serif'],
        interface: ['"DM Sans"', '"Helvetica Neue"', 'sans-serif'],
        mono:      ['"JetBrains Mono"', 'Consolas', 'monospace'],
      },
    },
  },
  plugins: [],
};
