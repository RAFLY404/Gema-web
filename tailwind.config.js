/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: { extend: { colors: { paper: 'var(--paper)', ink: 'var(--ink)', muted: 'var(--muted)', line: 'var(--line)', accent: 'var(--accent)', tint: 'var(--tint)' }, fontFamily: { sans: ['Inter', 'sans-serif'], display: ['Fraunces', 'serif'] } } },
  plugins: [],
}
