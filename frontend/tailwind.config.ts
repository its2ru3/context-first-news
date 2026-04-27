import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        background: '#fdf8f8',
        surface: '#fdf8f8',
        'surface-base': '#fcfaf8',
        'surface-container-lowest': '#ffffff',
        'surface-container-low': '#f7f3f2',
        'surface-container': '#f1edec',
        'surface-container-high': '#ebe7e6',
        'surface-morphic': 'rgba(255, 255, 255, 0.72)',
        primary: '#000000',
        secondary: '#0053cf',
        'on-surface': '#1c1b1b',
        'on-surface-variant': '#444748',
        'text-editorial': '#1a1a1a',
        'text-muted': '#666666',
        outline: '#747878',
        'outline-variant': '#c4c7c7',
        'border-subtle': 'rgba(0, 0, 0, 0.08)',
        'sector-active': '#121212',
        'sector-inactive': '#f3f4f6',
      },
      boxShadow: {
        soft: '0 16px 45px rgba(0, 0, 0, 0.06)',
        morphic: '0 18px 60px rgba(0, 0, 0, 0.12)',
      },
      maxWidth: {
        'container-max': '1200px',
        'reading-column': '680px',
      },
      fontFamily: {
        sans: ['"Work Sans"', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        serif: ['Newsreader', 'Georgia', 'serif'],
        metadata: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
export default config
