import type { Metadata } from 'next';
import { ariary, MENU } from '@/lib/maison';

// Version 1 : pas de meta description sur cette page (défaut volontaire).
export const metadata: Metadata = { title: 'La carte' };

export default function CartePage() {
  return (
    <div className="page">
      <h1>La carte</h1>
      <p className="lead">Prix à l’unité, servis sur place ou à emporter.</p>
      {MENU.map((section) => (
        <section key={section.title} className="menu-section" aria-labelledby={slug(section.title)}>
          <div className="menu-head">
            <h2 id={slug(section.title)}>{section.title}</h2>
            <p>{section.intro}</p>
          </div>
          <ul className="slate">
            {section.items.map((item) => (
              <li key={item.name}>
                {/* Version 1 : illustrations sans texte alternatif (défaut volontaire) */}
                {item.image ? (
                  <img src={item.image} width={72} height={54} />
                ) : (
                  <span className="slate-blank" />
                )}
                <div className="slate-text">
                  <span className="slate-name">{item.name}</span>
                  <span className="slate-detail">{item.detail}</span>
                </div>
                <span className="slate-dots" aria-hidden="true" />
                <span className="slate-price">{ariary(item.price)}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

const slug = (text: string) =>
  text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z]+/g, '-');
