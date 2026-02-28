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
        'bg-deep': '#0a0a0f',
        'bg-card': '#12121a',
        'accent-primary': '#ff6b35',
        'accent-secondary': '#f7c59f',
        'success': '#2dd4bf',
        'warning': '#fbbf24',
        'danger': '#ef4444',
        'text-primary': '#fafafa',
        'text-secondary': '#a1a1aa',
        'border': '#27272a',
      },
      fontFamily: {
        'display': ['Playfair Display', 'serif'],
        'sans': ['DM Sans', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
