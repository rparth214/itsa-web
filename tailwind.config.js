/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: '#090D0B',
          900: '#0F1713',
          800: '#13201A',
          700: '#1A2D24',
        },
        bio: {
          50: '#ECFDF5',
          100: '#D1FAE5',
          200: '#A7F3D0',
          300: '#6EE7B7',
          400: '#34D399',
          500: '#10B981',
          600: '#059669',
          700: '#047857',
          800: '#065F46',
          900: '#064E3B',
        },
        moss: {
          400: '#22C55E',
          500: '#16A34A',
        },
        cream: '#F0FDF4',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 40px -10px rgba(16, 185, 129, 0.45)',
        'glow-lg': '0 0 80px -20px rgba(16, 185, 129, 0.55)',
        card: '0 8px 40px -12px rgba(0, 0, 0, 0.6)',
      },
      backgroundImage: {
        'radial-fade': 'radial-gradient(circle at 50% 0%, rgba(16,185,129,0.15), transparent 60%)',
        'mesh': 'radial-gradient(at 20% 20%, rgba(16,185,129,0.12) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(52,211,153,0.10) 0px, transparent 50%), radial-gradient(at 50% 100%, rgba(34,197,94,0.08) 0px, transparent 50%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        pulseGlow: {
          '0%, 100%': { opacity: '0.4' },
          '50%': { opacity: '0.9' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        spinSlow: {
          from: { transform: 'rotate(0deg)' },
          to: { transform: 'rotate(360deg)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px -10px rgba(16,185,129,0.4)' },
          '50%': { boxShadow: '0 0 40px -8px rgba(16,185,129,0.7)' },
        },
        riseIn: {
          from: { opacity: '0', transform: 'translateY(30px) scale(0.98)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        sweep: {
          '0%': { transform: 'translateX(-120%) skewX(-15deg)' },
          '100%': { transform: 'translateX(220%) skewX(-15deg)' },
        },
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        pulseGlow: 'pulseGlow 4s ease-in-out infinite',
        shimmer: 'shimmer 3s linear infinite',
        spinSlow: 'spinSlow 40s linear infinite',
        glowPulse: 'glowPulse 3s ease-in-out infinite',
        riseIn: 'riseIn 0.6s cubic-bezier(0.16,1,0.3,1) forwards',
        sweep: 'sweep 2.5s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
