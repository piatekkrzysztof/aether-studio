/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      /* ─── COLOUR TOKENS ─────────────────────────────────────────────── */
      colors: {
        aether: {
          /* Canvas / Backgrounds */
          void:     '#07090E',   /* deepest background */
          ink:      '#0D1017',   /* main dark bg */
          dusk:     '#131720',   /* card base dark */
          shadow:   '#1A1F2E',   /* elevated surfaces */

          /* Neutrals */
          stone:    '#2E3347',   /* borders, dividers */
          pewter:   '#4A5068',   /* muted text, icons */
          silver:   '#8892A8',   /* secondary text */
          mist:     '#B8C2D4',   /* body text */
          pearl:    '#D8DFE8',   /* headings on dark */
          white:    '#F2F4F8',   /* primary text */

          /* Brand — Ice Spectrum */
          frost:    '#A8C8DC',   /* ice blue accent */
          ice:      '#C4DAEC',   /* lighter ice */
          glacier:  '#E0EEF8',   /* near-white ice */

          /* Brand — Lilac Spectrum */
          dusk2:    '#5A4E78',   /* deep lilac */
          lilac:    '#8B7FA8',   /* core lilac */
          lavender: '#B4AACB',   /* light lilac */
          bloom:    '#D4CEEA',   /* palest lilac */

          /* Brand — Accent / Signal */
          signal:   '#C8A8D4',   /* warm accent lilac */
          aurora:   '#A8D4C8',   /* teal accent */
          ember:    '#D4B8A0',   /* warm accent (sparingly) */
        },
      },

      /* ─── TYPOGRAPHY SCALE ──────────────────────────────────────────── */
      fontFamily: {
        display:  ['"Cormorant Garamond"', '"Playfair Display"', 'Georgia', 'serif'],
        interface: ['"DM Sans"', '"Haas Grotesk"', '"Helvetica Neue"', 'sans-serif'],
        mono:     ['"JetBrains Mono"', '"Fira Code"', 'Consolas', 'monospace'],
      },
      fontSize: {
        '2xs':  ['0.625rem',  { lineHeight: '1rem' }],
        xs:     ['0.75rem',   { lineHeight: '1.125rem' }],
        sm:     ['0.875rem',  { lineHeight: '1.375rem' }],
        base:   ['1rem',      { lineHeight: '1.625rem' }],
        md:     ['1.125rem',  { lineHeight: '1.75rem' }],
        lg:     ['1.25rem',   { lineHeight: '1.875rem' }],
        xl:     ['1.5rem',    { lineHeight: '2rem' }],
        '2xl':  ['1.875rem',  { lineHeight: '2.375rem' }],
        '3xl':  ['2.25rem',   { lineHeight: '2.75rem' }],
        '4xl':  ['3rem',      { lineHeight: '3.5rem',    letterSpacing: '-0.02em' }],
        '5xl':  ['3.75rem',   { lineHeight: '4.25rem',   letterSpacing: '-0.025em' }],
        '6xl':  ['4.5rem',    { lineHeight: '5rem',      letterSpacing: '-0.03em' }],
        '7xl':  ['6rem',      { lineHeight: '6.5rem',    letterSpacing: '-0.04em' }],
        '8xl':  ['8rem',      { lineHeight: '8.5rem',    letterSpacing: '-0.05em' }],
        fluid:  ['clamp(3rem, 7vw, 7rem)', { lineHeight: '1.05' }],
      },

      /* ─── SPACING ───────────────────────────────────────────────────── */
      spacing: {
        '4.5':  '1.125rem',
        '13':   '3.25rem',
        '18':   '4.5rem',
        '22':   '5.5rem',
        '26':   '6.5rem',
        '30':   '7.5rem',
        '34':   '8.5rem',
        '72':   '18rem',
        '80':   '20rem',
        '88':   '22rem',
        '96':   '24rem',
        '104':  '26rem',
        '112':  '28rem',
        '120':  '30rem',
        '128':  '32rem',
      },

      /* ─── BENTO GRID ────────────────────────────────────────────────── */
      gridTemplateColumns: {
        bento:    'repeat(12, 1fr)',
        'bento-6': 'repeat(6, 1fr)',
      },
      gridTemplateRows: {
        bento:    'repeat(6, minmax(80px, auto))',
      },

      /* ─── BLUR HIERARCHY (3 levels only) ───────────────────────────── */
      backdropBlur: {
        xs:   '4px',    /* subtle depth */
        sm:   '12px',   /* mid glass */
        md:   '24px',   /* foreground glass */
        /* NO larger values — discipline */
      },

      /* ─── SHADOWS (soft, layered) ───────────────────────────────────── */
      boxShadow: {
        'glass-sm':  '0 1px 2px rgba(0,0,0,0.15), 0 0 0 1px rgba(255,255,255,0.04)',
        'glass-md':  '0 4px 24px rgba(0,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.06)',
        'glass-lg':  '0 12px 48px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.08)',
        'glow-lilac':'0 0 40px rgba(139,127,168,0.2)',
        'glow-frost': '0 0 40px rgba(168,200,220,0.15)',
        'inner-rim': 'inset 0 1px 0 rgba(255,255,255,0.08)',
      },

      /* ─── BORDER RADIUS ─────────────────────────────────────────────── */
      borderRadius: {
        card:  '16px',
        card2: '20px',
        card3: '24px',
      },

      /* ─── TRANSITIONS ───────────────────────────────────────────────── */
      transitionTimingFunction: {
        'expo-out':  'cubic-bezier(0.16, 1, 0.3, 1)',
        'expo-in':   'cubic-bezier(0.7, 0, 0.84, 0)',
        'spring':    'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'editorial': 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
      },
      transitionDuration: {
        '350':  '350ms',
        '450':  '450ms',
        '600':  '600ms',
        '800':  '800ms',
        '1200': '1200ms',
      },

      /* ─── KEYFRAMES ─────────────────────────────────────────────────── */
      keyframes: {
        'grain': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '10%':       { transform: 'translate(-2%, -3%)' },
          '30%':       { transform: 'translate(3%, -1%)' },
          '50%':       { transform: 'translate(-1%, 2%)' },
          '70%':       { transform: 'translate(2%, 1%)' },
          '90%':       { transform: 'translate(-3%, 2%)' },
        },
        'shimmer': {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-8px)' },
        },
        'pulse-glow': {
          '0%, 100%': { opacity: '0.4' },
          '50%':      { opacity: '0.8' },
        },
        'reveal-up': {
          '0%':   { opacity: '0', transform: 'translateY(32px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'reveal-in': {
          '0%':   { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        'slide-left': {
          '0%':   { transform: 'translateX(100%)' },
          '100%': { transform: 'translateX(0)' },
        },
      },
      animation: {
        'grain':       'grain 4s steps(1) infinite',
        'shimmer':     'shimmer 3s linear infinite',
        'float':       'float 6s ease-in-out infinite',
        'pulse-glow':  'pulse-glow 3s ease-in-out infinite',
        'reveal-up':   'reveal-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'reveal-in':   'reveal-in 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'slide-left':  'slide-left 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards',
      },
    },
  },
  plugins: [],
};
