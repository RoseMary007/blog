/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // Pixel-perfect, high-end "Beyond UI" palette
        background: '#FFFFFF',
        surface: '#F8FAFC',
        primary: '#0F172A',
        secondary: '#64748B',
        accent: '#4F46E5',
      },
      fontFamily: {
        // Premium Inter typography system
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      letterSpacing: {
        // Tight font tracking helpers for refined layout appearance
        tightest: '-0.075em',
        tighter: '-0.05em',
        tight: '-0.025em',
        snug: '-0.01em',
      },
    },
  },
  plugins: [],
}
