import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './data/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: '#FDF8F3',
        ivory: '#FFFDF9',
        blush: '#FBE8EE',
        blushDeep: '#F4BACB',
        roseAccent: '#D96B8A',
        lavender: '#EAE2F8',
        lavenderDeep: '#C3B1E1',
        peach: '#FCE5D8',
        peachDeep: '#F4BE9E',
        cocoaDark: '#3E2723',
        cocoa: '#6D4C3D',
        duduBrown: '#9C6B49',
        duduBelly: '#F2D8C2',
        nightSky: '#16121E',
        nightCard: '#221C30',
        softGrey: '#78717D',
      },
      fontFamily: {
        serif: ['var(--font-serif)', '"Playfair Display"', 'Georgia', 'serif'],
        sans: ['var(--font-sans)', '"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
        handwriting: ['var(--font-handwriting)', '"Caveat"', 'cursive'],
        mono: ['var(--font-mono)', '"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 12px 40px -12px rgba(109, 76, 61, 0.12)',
        card: '0 18px 45px -15px rgba(217, 107, 138, 0.18), 0 4px 16px -4px rgba(109, 76, 61, 0.06)',
        polaroid: '0 14px 28px -8px rgba(62, 39, 35, 0.16)',
        glow: '0 0 36px rgba(244, 186, 203, 0.45)',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        wiggleSoft: {
          '0%, 100%': { transform: 'rotate(-2deg)' },
          '50%': { transform: 'rotate(2deg)' },
        },
      },
      animation: {
        'float-slow': 'floatSlow 4.5s ease-in-out infinite',
        'wiggle-soft': 'wiggleSoft 3.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
