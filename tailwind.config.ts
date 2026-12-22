import type { Config } from 'tailwindcss';

/**
 * Sistema visual «La mesa».
 *
 * Campos planos de color a sangre, una sola familia tipográfica de ancho
 * variable (Archivo) y todo ilustrado desde arriba, como una mesa puesta.
 * Los colores salen del propio local: el terciopelo verde botella, la manzana
 * que hay en cada mesa, y el mantel.
 */
const config: Config = {
  content: ['./src/components/**/*.{ts,tsx}', './src/app/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        tomate:  { DEFAULT: '#DB2A1A', hondo: '#B51E10' },
        rosa:    { DEFAULT: '#FFC4CF', claro: '#FFF0F2' },
        botella: { DEFAULT: '#0F4030', hondo: '#0A2E22' },
        manzana: { DEFAULT: '#BFD730', hondo: '#5E6E0C' },
        tinta:   { DEFAULT: '#0B2219', suave: '#4C5F56' },
        linea:   '#D9E0DC',
      },
      fontFamily: {
        sans: ['var(--font-archivo)', 'Archivo', 'Arial Narrow', 'Arial', 'sans-serif'],
      },
      borderRadius: { campo: '14px', ficha: '20px' },
      maxWidth: { sala: '1320px' },
    },
  },
  plugins: [],
};

export default config;
