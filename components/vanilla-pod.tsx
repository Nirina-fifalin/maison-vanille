/**
 * La gousse de vanille tracée une fois au chargement derrière le wordmark.
 * Seule animation du site ; immobile si l'utilisateur réduit les animations.
 */
export function VanillaPod() {
  return (
    <svg className="pod" viewBox="0 0 1200 420" aria-hidden="true" focusable="false">
      <path
        className="pod-line"
        d="M40 330 C 220 380, 380 120, 600 170 S 940 360, 1160 90"
        pathLength={1}
      />
      <path
        className="pod-line pod-line-thin"
        d="M60 352 C 240 398, 396 146, 610 192 S 950 384, 1150 112"
        pathLength={1}
      />
    </svg>
  );
}
