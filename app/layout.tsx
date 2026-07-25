import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Pressing Saint Pio',
  description: 'Plateforme de gestion multi-pressing',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}
