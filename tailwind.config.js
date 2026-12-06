/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: 'var(--paper)',
        surface: 'var(--surface)',
        ink: 'var(--ink)',
        muted: 'var(--muted)',
        line: 'var(--line)',
        'line-strong': 'var(--line-strong)',
        signal: 'var(--signal)',
        panel: 'var(--panel)',
        'panel-raised': 'var(--panel-raised)',
        'panel-text': 'var(--panel-text)',
        'panel-muted': 'var(--panel-muted)',
        'panel-line': 'var(--panel-line)',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Instrument Serif"', 'Georgia', 'Times New Roman', 'serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        control: '10px',
        card: '18px',
      },
      maxWidth: {
        shell: '1200px',
      },
    },
  },
  plugins: [],
}