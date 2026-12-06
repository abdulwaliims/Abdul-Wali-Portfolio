/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: '#0a0a0f', 2: '#0e0e16', card: '#11111a' },
        indigo: { DEFAULT: '#6366f1', soft: '#818cf8', deep: '#4338ca' },
        cyan: { DEFAULT: '#22d3ee', soft: '#67e8f9' },
        fg: { DEFAULT: '#e5e7eb', muted: '#9ca3af', dim: '#6b7280' },
        line: 'rgba(255,255,255,0.08)',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
    },
  },
  plugins: [],
};
