import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import '@fontsource/gloock';
import '@fontsource-variable/hanken-grotesk';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import './globals.css';

// Version 1 : pas de description par défaut, seule l'accueil en a une (défaut volontaire).
export const metadata: Metadata = {
  title: { default: 'Maison Vanille', template: '%s | Maison Vanille' },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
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
