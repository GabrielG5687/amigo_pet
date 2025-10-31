/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paleta PataSolidária
        primary: {
          DEFAULT: '#F4A261', // Laranja aconchegante
          light: '#F7B885',
          dark: '#E8904D',
        },
        secondary: {
          DEFAULT: '#2A9D8F', // Verde suave
          light: '#4DB5A8',
          dark: '#1F7A6F',
        },
        background: {
          DEFAULT: '#FFF8F0', // Bege clarinho
          light: '#FFFCF7',
        },
        text: {
          DEFAULT: '#333333', // Cinza escuro
          light: '#666666',
        },
        details: {
          DEFAULT: '#8D6E63', // Marrom claro
          light: '#A1887F',
        },
        success: {
          DEFAULT: '#4CAF50', // Verde
        },
        error: {
          DEFAULT: '#E76F51', // Vermelho
        }
      },
    },
  },
  plugins: [],
}
