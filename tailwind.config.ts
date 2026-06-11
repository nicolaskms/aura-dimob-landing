import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        aura: {
          black: '#050505',
          blackSoft: '#080808',
          gold: '#C8972A',
          goldLight: '#FFD250',
          warm: '#EDE8DC',
          warmLight: '#F0EDE6',
          muted: 'rgba(237,232,220,0.58)',
          line: 'rgba(200,151,42,0.28)'
        }
      },
      fontFamily: {
        display: ['Playfair Display', 'Cormorant Garamond', 'Georgia', 'serif'],
        sans: ['Raleway', 'Jost', 'Arial', 'sans-serif']
      },
      boxShadow: {
        aura: '0 24px 80px rgba(0,0,0,0.52)',
        gold: '0 0 45px rgba(200,151,42,0.14)'
      },
      backgroundImage: {
        'gold-radial': 'radial-gradient(circle at center, rgba(255,210,80,0.16), transparent 62%)'
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(18px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slowPulse: {
          '0%, 100%': { opacity: '0.22', transform: 'scale(0.96)' },
          '50%': { opacity: '0.55', transform: 'scale(1.04)' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' }
        }
      },
      animation: {
        'fade-up': 'fadeUp 900ms cubic-bezier(.16,1,.3,1) both',
        'fade-in': 'fadeIn 1100ms ease both',
        'slow-pulse': 'slowPulse 6s ease-in-out infinite',
        float: 'float 8s ease-in-out infinite'
      }
    }
  },
  plugins: []
};

export default config;
