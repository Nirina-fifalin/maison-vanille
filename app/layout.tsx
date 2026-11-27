import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/gloock';
import '@fontsource-variable/hanken-grotesk';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { StructuredData } from '@/components/structured-data';
import './globals.css';

// Adresse publique du site : base des URL canoniques de chaque page
export const metadata: Metadata = {
  metadataBase: new URL('https://maison-vanille-navy.vercel.app'),
  title: { default: 'Maison Vanille', template: '%s | Maison Vanille' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <StructuredData />
        <a className="skip" href="#contenu">
          Aller au contenu
        </a>
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
