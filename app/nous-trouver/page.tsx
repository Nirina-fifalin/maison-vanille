import type { Metadata } from 'next';
import { MAISON } from '@/lib/maison';

// Version 1 : pas de meta description ni de données structurées (défauts volontaires).
export const metadata: Metadata = { title: 'Nous trouver' };

export default function NousTrouverPage() {
  return (
    <div className="page">
      <h1>Nous trouver</h1>
      <div className="visit-grid">
        <section aria-labelledby="adresse">
          <h2 id="adresse">Adresse</h2>
          <address>
            {MAISON.name}
            <br />
            {MAISON.address}
            <br />
            {MAISON.city}, {MAISON.country}
          </address>
          <p>À deux minutes du rond-point d’Ankorondrano, en face de la pharmacie.</p>
        </section>
        <section aria-labelledby="horaires">
          <h2 id="horaires">Horaires</h2>
          <dl className="hours">
            {MAISON.hours.map((slot) => (
              <div key={slot.days}>
                <dt>{slot.days}</dt>
                <dd>{slot.time}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="telephone">
          <h2 id="telephone">Téléphone</h2>
          <p>
            <a href={MAISON.phoneHref}>{MAISON.phone}</a>
          </p>
          <p>Pour les commandes de gâteaux, appelez au moins 48 h avant.</p>
        </section>
      </div>
    </div>
  );
}
