import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  safelist: [
    'bg-purple-500', 'bg-purple-100', 'bg-purple-600', 'border-purple-300',
    'text-purple-600', 'text-purple-700', 'from-purple-400', 'to-purple-600',
    'bg-green-500', 'bg-green-100', 'bg-green-600', 'border-green-300',
    'text-green-600', 'text-green-700', 'from-green-400', 'to-green-600',
    'bg-orange-500', 'bg-orange-100', 'bg-orange-600', 'border-orange-300',
    'text-orange-600', 'text-orange-700', 'from-orange-400', 'to-orange-600',
  ],
  theme: {
    extend: {
      fontFamily: {
        heebo: ['Heebo', 'sans-serif'],
        nunito: ['Nunito', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
