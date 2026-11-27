import type { Metadata } from 'next';
import { MAISON } from '@/lib/maison';

// Version 1 : pas de données structurées (ajoutées à la vague 2).
export const metadata: Metadata = {
  title: 'Nous trouver',
  description:
    'Maison Vanille, Lot IVG 12, Ankorondrano, Antananarivo : adresse, horaires d’ouverture du lundi au dimanche et téléphone.',
  alternates: { canonical: '/nous-trouver' },
};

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

      <section className="menu-section prose" aria-labelledby="acces">
        <h2 id="acces">Venir à la boutique</h2>
        <p>
          La boutique est au rez-de-chaussée, au bord de la route principale d’Ankorondrano. En taxi,
          demandez le rond-point d’Ankorondrano : nous sommes à deux minutes à pied, en face de la
          pharmacie. Trois places de stationnement sont réservées à nos clients devant l’entrée.
        </p>
        <p>
          La salle compte vingt places assises et une petite terrasse ombragée. L’entrée est de
          plain-pied, sans marche, et une table basse est prévue pour les fauteuils roulants. Le
          paiement se fait en espèces ou par Mvola.
        </p>
      </section>

      <section className="menu-section prose" aria-labelledby="meilleur-moment">
        <h2 id="meilleur-moment">Le meilleur moment pour passer</h2>
        <p>
          Les croissants sortent du four à 6 h 30 et partent vite le samedi. Entre 12 h et 13 h, la
          salle est pleine avec les bureaux du quartier : venez un peu plus tôt pour une table. Le
          dimanche matin, nous fermons à 13 h.
        </p>
      </section>

      <section className="menu-section prose" aria-labelledby="questions">
        <h2 id="questions">Questions fréquentes</h2>
        <h3>Peut-on réserver une table ?</h3>
        <p>
          Non, la salle fonctionne sans réservation. Pour un groupe de plus de huit personnes,
          appelez-nous la veille : nous rapprochons quelques tables pour vous.
        </p>
        <h3>Avez-vous des desserts sans gluten ?</h3>
        <p>
          Nous n’avons pas de recette garantie sans gluten, car toute la production se fait dans le
          même atelier. Les mofo gasy, à base de farine de riz, en contiennent très peu, mais nous ne
          pouvons pas exclure des traces.
        </p>
        <h3>Ouvrez-vous les jours fériés ?</h3>
        <p>
          Oui, aux horaires du dimanche, sauf le 1er janvier et le 26 juin, jour de la fête
          nationale. Les fermetures exceptionnelles sont annoncées une semaine à l’avance à la
          boutique.
        </p>
        <h3>Acceptez-vous les cartes bancaires ?</h3>
        <p>
          Pas encore : nous acceptons les espèces et Mvola. Un distributeur de billets se trouve à
          deux cents mètres, sur la route d’Antanimena, juste après la station-service.
        </p>
      </section>
    </div>
  );
}
