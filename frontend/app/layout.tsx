import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import dynamic from 'next/dynamic';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const jetbrains = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

const GrainOverlay = dynamic(
  () => import('@/app/components/GrainOverlay').then((m) => m.GrainOverlay),
  { ssr: false }
);

export const metadata: Metadata = {
  title: 'SekaiDev | Desarrollo de Software a la Medida',
  description:
    'Soluciones de seguridad, apps móviles, software contable y POS para comercios y restaurantes.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" className={`${inter.variable} ${jetbrains.variable}`}>
      <body className="bg-dark-950 font-sans text-white antialiased">
        <GrainOverlay />
        {children}
      </body>
    </html>
  );
}
