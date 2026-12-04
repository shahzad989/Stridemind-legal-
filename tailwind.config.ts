import type { Config } from 'tailwindcss';

// 2026-12-04 redesign: the site now wears the app's warm look (the app repo's
// constants/colors.ts: cream canvas, forest sage, honey, teal, warm ink).
// WHY the gray, green and white names are remapped rather than renamed: every
// page already speaks in them, so changing them here moves the whole site,
// blog and legal pages included, onto one palette with no page left behind.
const config: Config = {
  content: ['./components/**/*.{ts,tsx}', './app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        white: '#FFFDF8',
        canvas: '#FBF6EC',
        sand: '#F4ECDA',
        line: '#EADFCB',
        brand: '#3D6B35',
        'brand-dark': '#2A4D24',
        'brand-light': '#E6EFDF',
        'brand-muted': '#F0F3E6',
        honey: { DEFAULT: '#E2A93A', deep: '#7E560F', soft: '#FCEFD2', lip: '#F0DCAE' },
        teal: { DEFAULT: '#2F7D78', deep: '#22605C', soft: '#E1F0EC', lip: '#C3DED6' },
        terracotta: '#D9674A',
        gray: {
          50: '#F8F2E6', 100: '#F1E8D6', 200: '#EADFCB', 300: '#D8CAB0', 400: '#B3A899',
          500: '#746A60', 600: '#625950', 700: '#4A423B', 800: '#3A332D', 900: '#2B2520',
        },
        green: {
          50: '#F3F6EC', 100: '#FCEFD2', 200: '#F0DCAE', 300: '#E2A93A', 400: '#C9922C',
          500: '#A8741A', 600: '#7E560F', 700: '#7E560F', 800: '#5E400B', 900: '#3F2B07',
        },
        cockpit: '#07101E',
        'cockpit-muted': '#8FA8C8',
        sage: '#3D6B35',
      },
      fontFamily: {
        // Nunito for headings and buttons, the system font for reading, the
        // same split the app makes (constants/type.ts).
        display: ['var(--font-display)', 'ui-rounded', 'system-ui', 'sans-serif'],
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Helvetica Neue', 'Arial', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
