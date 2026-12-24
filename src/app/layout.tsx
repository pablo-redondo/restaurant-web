import type { Metadata, Viewport } from 'next';
import { Syne, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { SITE_URL } from '@/lib/siteUrl';
import { AuthProvider } from '@/context/AuthContext';
import PublicShell from './PublicShell';
import ScrollProgress from '@/components/ScrollProgress';
import CursorSpotlight from '@/components/CursorSpotlight';
import CustomCursor from '@/components/CustomCursor';
import ApiWarmup from '@/components/ApiWarmup';

const syne = Syne({
  weight: ['400', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-syne',
  display: 'swap',
});

const plusJakarta = Plus_Jakarta_Sans({
  weight: ['300', '400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Restaurante Marqués — Alta cocina en Madrid desde 1987',
    template: '%s · Restaurante Marqués',
  },
  description:
    'Restaurante Marqués, cocina de temporada en el corazón de Madrid desde 1987. Ingredientes de mercado, dos generaciones en la cocina y una sala única en Gran Vía.',
  keywords: ['restaurante madrid', 'restaurante gran vía', 'cocina de temporada madrid', 'marqués restaurante', 'reservar mesa madrid'],
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    siteName: 'Restaurante Marqués',
    locale: 'es_ES',
    type: 'website',
    images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'Interior del restaurante Marqués' }],
  },
  twitter: {
    card: 'summary_large_image',
    images: ['/og.jpg'],
  },
};

export const viewport: Viewport = { themeColor: '#172E22' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="es"
      className={`${syne.variable} ${plusJakarta.variable}`}
    >
      <body className="flex flex-col min-h-screen bg-[#F0F4F0]">
        <ApiWarmup />
        <ScrollProgress />
        <CustomCursor />
        <CursorSpotlight />
        <AuthProvider>
          <PublicShell>{children}</PublicShell>
        </AuthProvider>
      </body>
    </html>
  );
}
