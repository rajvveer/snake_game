/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'game-bg': '#050816',
        'game-panel': '#0d1428',
        'game-accent': '#00ff88',
        'game-danger': '#ff3366',
        'game-warning': '#ffaa00',
        'game-purple': '#a855f7',
        'game-blue': '#3b82f6',
        'game-muted': '#94a3b8',
      },
      fontFamily: {
        'orbitron': ['Orbitron', 'sans-serif'],
      },
      keyframes: {
        twinkle: {
          '0%, 100%': { opacity: '0.3' },
          '50%': { opacity: '1' },
        },
        ripple: {
          '0%': { width: '0', height: '0', opacity: '1' },
          '100%': { width: '300px', height: '300px', opacity: '0' },
        },
      },
      animation: {
        twinkle: 'twinkle 3s infinite',
        ripple: 'ripple 0.6s ease-out',
      },
      boxShadow: {
        'glow-accent': '0 0 20px rgba(0, 255, 136, 0.3)',
        'glow-danger': '0 4px 15px rgba(239, 68, 68, 0.3)',
        'glow-blue': '0 4px 15px rgba(59, 130, 246, 0.3)',
      },
    },
  },
  plugins: [],
}
