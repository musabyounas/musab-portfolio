/** Colors come from CSS variables (see index.css) so themes switch without rebuilding. */
const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: c('bg'), panel: c('panel'), ink: c('text'), muted: c('muted'), line: c('line'),
        a1: c('a1'), a2: c('a2'), hot: c('hot'), onaccent: c('on'),
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
      },
    },
  },
  plugins: [],
};
