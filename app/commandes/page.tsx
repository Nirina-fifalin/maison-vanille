import type { Metadata } from 'next';
import { MAISON } from '@/lib/maison';

// Version 1 : page volontairement courte (contenu enrichi à la vague 3).
export const metadata: Metadata = {
  title: 'Commandes',
  description:
    'Commandez votre gâteau d’anniversaire chez Maison Vanille à Antananarivo, au moins 48 h à l’avance, par téléphone.',
  alternates: { canonical: '/commandes' },
};

export default function CommandesPage() {
  return (
    <div className="page">
      <h1>Commandes</h1>
      <p className="lead">Gâteau d’anniversaire sur commande, 48 h à l’avance.</p>
      <p>
        Appelez-nous au <a href={MAISON.phoneHref}>{MAISON.phone}</a>.
      </p>
    </div>
  );
}
