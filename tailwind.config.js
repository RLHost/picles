/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          green: '#0f5132', // Verde Petróleo/Musgo
          light: '#f8fafc', // Fundo off-white
          gray: '#64748b',  // Cinza médio
          dark: '#1e293b',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        serif: ['Playfair Display', 'serif'], // Para dar o toque elegante/gourmet simulando a fonte script
      }
    },
  },
  plugins: [],
}