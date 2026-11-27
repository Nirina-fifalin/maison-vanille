import { MAISON } from '@/lib/maison';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div>
        <p className="footer-name">{MAISON.name}</p>
        <p>
          {MAISON.address}
          <br />
          {MAISON.city}, {MAISON.country}
        </p>
      </div>
      <div>
        {MAISON.hours.map((slot) => (
          <p key={slot.days}>
            {slot.days} : {slot.time}
          </p>
        ))}
      </div>
      <p>
        <a href={MAISON.phoneHref}>{MAISON.phone}</a>
      </p>
    </footer>
  );
}
