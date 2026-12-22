import type { Metadata, Viewport } from 'next';
import { Archivo } from 'next/font/google';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import PublicShell from './PublicShell';
import ApiWarmup from '@/components/ApiWarmup';

// Una sola familia con el eje de ancho (62–125 %): de cartel estrecho a rótulo
// ancho sin cargar un segundo tipo.
const archivo = Archivo({
  subsets: ['latin'],
  axes: ['wdth'],
  variable: '--font-archivo',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : 'http://localhost:3000')
  ),
  title: {
    default: 'Restaurante Marqués, cocina de mercado en Gran Vía desde 1987',
    template: '%s · Restaurante Marqués',
  },
  description:
    'Restaurante Marqués, cocina de temporada en el corazón de Madrid desde 1987. Ingredientes de mercado, dos generaciones en la cocina y una sala única en Gran Vía.',
  keywords: ['restaurante madrid', 'restaurante gran vía', 'cocina de temporada madrid', 'marqués restaurante', 'reservar mesa madrid'],
  icons: { icon: '/favicon.svg', shortcut: '/favicon.svg' },
  openGraph: {
    siteName: 'Restaurante Marqués',
    locale: 'es_ES',
    type: 'website',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'Restaurante Marqués, una mesa puesta vista desde arriba' }],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

export const viewport: Viewport = { themeColor: '#DB2A1A' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={archivo.variable} data-scroll-behavior="smooth">
      <body className="flex min-h-screen flex-col">
        <ApiWarmup />
        <AuthProvider>
          <PublicShell>{children}</PublicShell>
        </AuthProvider>
      </body>
    </html>
  );
}
