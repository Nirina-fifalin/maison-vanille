import Link from 'next/link';

const LINKS = [
  { href: '/carte', label: 'Carte' },
  { href: '/commandes', label: 'Commandes' },
  { href: '/nous-trouver', label: 'Nous trouver' },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link href="/" className="brand">
        Maison Vanille
      </Link>
      <nav aria-label="Navigation principale">
        <ul>
          {LINKS.map((link) => (
            <li key={link.href}>
              <Link href={link.href}>{link.label}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
