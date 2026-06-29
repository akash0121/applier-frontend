/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        ink: '#0B0E14',
        panel: '#121622',
        line: '#212635',
        signal: '#5EE6C1', // accent: a cool mint-cyan, evokes a job "match" / "go" signal
        amber: '#F2B33D', // manual-apply / attention accent
        mute: '#7C8597',
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace'],
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(94,230,193,0.15), 0 8px 30px rgba(94,230,193,0.08)',
      },
      borderRadius: {
        card: '14px',
      },
    },
  },
  plugins: [],
};
