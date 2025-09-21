/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary': '#2563eb',
        'secondary': '#1e40af',
        'success': '#10b981',
        'danger': '#ef4444',
        'warning': '#f59e0b',
        'dark': '#111827',
        'light': '#f3f4f6',
      },
    },
  },
  plugins: [],
};