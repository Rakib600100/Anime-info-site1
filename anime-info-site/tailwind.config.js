/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        bg: '#0f0f14',
        card: '#1a1a23',
        accent: '#ff4d6d',
        accent2: '#7c4dff',
      },
    },
  },
  plugins: [],
}
