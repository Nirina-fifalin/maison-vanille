import type { Metadata } from 'next';
import Link from 'next/link';
import { VanillaPod } from '@/components/vanilla-pod';
import { MAISON } from '@/lib/maison';

export const metadata: Metadata = {
  title: 'Maison Vanille | Pâtisserie et viennoiserie à Antananarivo',
  description:
    'Pâtisserie et viennoiserie à Ankorondrano, Antananarivo : croissants dès 6 h 30, éclairs et tartes parfumés à la vanille de Madagascar.',
  alternates: { canonical: '/' },
};

/** Les heures de sortie du four : une vraie séquence, d'où la frise. */
const FOURNEES = [
  { time: '6\u00a0h\u00a030', what: 'Croissants, pains au chocolat et mofo gasy encore tièdes.' },
  { time: '10\u00a0h', what: 'Éclairs, tartes au citron et millefeuilles.' },
  { time: '15\u00a0h\u00a030', what: 'Brioches et gâteaux au chocolat pour le goûter.' },
];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <VanillaPod />
        <h1 className="wordmark">
          <span>maison</span>
          <span>vanille</span>
        </h1>
        <p className="hero-text">
          Pâtisserie et viennoiserie à Ankorondrano. Chaque crème, chaque brioche est parfumée à la
          vanille Bourbon cultivée dans la région SAVA, au nord-est de l’île.
        </p>
        <div className="actions">
          <Link className="button" href="/carte">
            Voir la carte
          </Link>
          <Link className="button button-quiet" href="/commandes">
            Commander un gâteau
          </Link>
        </div>
      </section>

      <section className="band" aria-labelledby="fournees">
        <h2 id="fournees">Les fournées du jour</h2>
        <ol className="timeline">
          {FOURNEES.map((step) => (
            <li key={step.time}>
              <span className="time">{step.time}</span>
              <p>{step.what}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="split" aria-labelledby="vanille">
        <h2 id="vanille">Une seule vanille</h2>
        <div className="prose">
          <p>
            Nous achetons nos gousses directement à une coopérative de Sambava. Elles sèchent six
            mois avant d’arriver à l’atelier, où nous les fendons à la main pour la crème
            pâtissière, le millefeuille et le thé maison.
          </p>
          <p>
            Le matin, on vient pour un café au lait et un croissant. L’après-midi, pour une part de
            gâteau au chocolat ou une tarte au citron à emporter.
          </p>
          <p>
            Cette vanille se reconnaît à ses notes de cacao et de fruits secs. Nous la dosons
            légèrement, pour qu’elle accompagne le beurre et le chocolat sans les masquer. Les gousses
            déjà infusées sont séchées une seconde fois, puis broyées dans le sucre que nous
            saupoudrons sur les brioches : rien ne se perd.
          </p>
        </div>
      </section>

      <section className="split" aria-labelledby="midi">
        <h2 id="midi">Le midi, aussi</h2>
        <div className="prose">
          <p>
            De 11 h 30 à 14 h, la vitrine laisse de la place au salé : assiette composée avec les
            crudités du marché et du poulet rôti, sandwich jambon-fromage sur notre baguette, quiche
            du jour. On l’accompagne d’un jus de fruits frais pressé à la commande, mangue ou ananas
            selon la saison.
          </p>
          <p>
            Les bureaux d’Ankorondrano commandent souvent pour toute l’équipe : appelez avant 10 h et
            nous préparons les sachets à l’heure dite, avec la facture au nom de votre société.
          </p>
          <p>
            Le samedi, la carte du midi s’agrandit : tarte salée aux légumes, salade de lentilles
            d’Antsirabe et, pour le dessert, une part de millefeuille ou d’éclair à la vanille. Les
            enfants ont droit à un petit pain au lait offert avec chaque assiette.
          </p>
        </div>
      </section>

      <section className="visit">
        <h2>Passer nous voir</h2>
        <p>
          {MAISON.address}, {MAISON.city}. Ouvert du lundi au samedi de 6&nbsp;h&nbsp;30 à
          18&nbsp;h&nbsp;30, et le dimanche de 7&nbsp;h à 13&nbsp;h.
        </p>
        <Link href="/nous-trouver">Plan et horaires</Link>
      </section>
    </>
  );
}
