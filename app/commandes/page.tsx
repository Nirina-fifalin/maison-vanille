import type { Metadata } from 'next';
import { ariary, MAISON } from '@/lib/maison';

export const metadata: Metadata = {
  title: 'Commandes',
  description:
    'Commandez votre gâteau d’anniversaire chez Maison Vanille à Antananarivo, au moins 48 h à l’avance, par téléphone.',
  alternates: { canonical: '/commandes' },
};

const SIZES = [
  { parts: '6 parts', price: 45000 },
  { parts: '10 parts', price: 70000 },
  { parts: '16 parts', price: 105000 },
];

/** Les étapes d'une commande : une vraie séquence, d'où la liste numérotée. */
const STEPS = [
  'Appelez-nous au moins 48 h avant la date, ou passez au comptoir.',
  'Choisissez la taille, le parfum et le message à écrire sur le gâteau.',
  'Réglez un acompte de moitié, en espèces ou par Mvola.',
  'Retirez votre gâteau à l’heure convenue, dans une boîte réfrigérée.',
];

export default function CommandesPage() {
  return (
    <div className="page">
      <h1>Commandes</h1>
      <p className="lead">
        Gâteau d’anniversaire, pièce montée ou plateau de viennoiseries pour le bureau : nous
        préparons vos commandes dans l’atelier d’Ankorondrano.
      </p>

      <section className="menu-section" aria-labelledby="gateaux">
        <div className="menu-head">
          <h2 id="gateaux">Gâteaux d’anniversaire</h2>
          <p>
            Trois parfums au choix : vanille et fruits rouges, chocolat noir et praliné, ou mangue et
            passion. Le message est écrit au chocolat, sans supplément.
          </p>
        </div>
        <ul className="slate">
          {SIZES.map((size) => (
            <li key={size.parts}>
              <span className="slate-blank" />
              <div className="slate-text">
                <span className="slate-name">Gâteau d’anniversaire, {size.parts}</span>
                <span className="slate-detail">Génoise, crème à la vanille, décor au choix</span>
              </div>
              <span className="slate-dots" aria-hidden="true" />
              <span className="slate-price">{ariary(size.price)}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="menu-section prose" aria-labelledby="etapes">
        <h2 id="etapes">Comment commander</h2>
        <ol className="steps">
          {STEPS.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p>
          Téléphone : <a href={MAISON.phoneHref}>{MAISON.phone}</a>, tous les jours pendant les
          heures d’ouverture.
        </p>
      </section>

      <section className="menu-section prose" aria-labelledby="bureaux">
        <h2 id="bureaux">Pour les bureaux et les événements</h2>
        <p>
          Plateau de vingt mini-viennoiseries pour une réunion, buffet sucré pour un baptême ou un
          mariage : décrivez-nous l’occasion et le nombre d’invités, nous vous proposons une
          composition et un prix sous 24 h. Les commandes de plus de cinquante pièces se préparent une
          semaine à l’avance.
        </p>
        <p>
          Nous livrons à Ankorondrano, Antanimena et Ivandry pour toute commande de plus de
          100 000 Ar ; ailleurs, le retrait se fait à la boutique.
        </p>
      </section>

      <section className="menu-section prose" aria-labelledby="conservation">
        <h2 id="conservation">Conservation et transport</h2>
        <p>
          Nos gâteaux à la crème se gardent au réfrigérateur et se dégustent dans les 48 heures.
          Sortez-les vingt minutes avant de servir : la crème à la vanille retrouve alors tout son
          parfum. Pendant le trajet, gardez la boîte à plat et à l’abri du soleil, surtout entre
          octobre et avril, quand il fait chaud à Antananarivo. Les viennoiseries se réchauffent
          cinq minutes au four, jamais au micro-ondes.
        </p>
        <p>
          Une question sur une commande en cours ? Appelez-nous en indiquant le nom donné lors de la
          commande et la date de retrait : nous pouvons encore changer le message ou le parfum
          jusqu’à la veille à midi.
        </p>
      </section>
    </div>
  );
}
