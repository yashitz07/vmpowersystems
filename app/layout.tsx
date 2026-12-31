import type { Metadata, Viewport } from 'next';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://www.vmpowersystems.com'),
  title: 'VM Power Systems – Industrial Electrical Sales & Services | Panoli, Bharuch',
  description: 'VM Power Systems – Your one-stop industrial electrical solution. HT/LT Panels, Cables, Earthing, LED Lights, Flameproof Products, CCTV & more. Panoli, Bharuch, Gujarat. 18+ Years Experience.',
  keywords: 'VM Power Systems, electrical panels, HT LT panels, MCC PCC APFC, industrial electrical, Panoli, Bharuch, Gujarat',
  openGraph: { title: 'VM Power Systems – Industrial Electrical Sales & Services', description: '18+ years of excellence in industrial electrical solutions.', type: 'website', url: '/' }
};
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap" />
      </head>
      <body>{children}</body>
    </html>
  );
}
