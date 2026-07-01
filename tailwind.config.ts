import type { Config } from 'tailwindcss';

export default {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        background: '#08090A',
        surface: '#0F1114',
        surface2: '#16191E',
        surface3: '#1E2228',
        border: '#2A2D35',
        accent: '#6C5CE7',
        cyan: '#00D4FF',
        text: '#F0F2F5',
        muted: '#8B92A5',
        success: '#00C48C',
        warning: '#FFB800',
        error: '#FF4D6A',
      },
      boxShadow: {
        glow: '0 0 20px rgba(108,92,231,0.3)',
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['"Cabinet Grotesk"', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
    },
  },
  plugins: [],
} satisfies Config;
