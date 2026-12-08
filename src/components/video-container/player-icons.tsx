type IconProps = { className?: string };

/* The player's two icons. They live here rather than in ui/social-icons.tsx
 * because nothing else uses them. Both are drawn on a 24 grid and centred on
 * it, so they need no nudging inside a round button.
 *
 * Centring the triangle means centring its ink, not its three points. The
 * stroke that rounds the corners pushes the outline half a stroke width out
 * all round, so the drawn shape runs from 6.5 to 17.5 -- centre 12 -- while
 * the points themselves sit between 7.5 and 16.5. Move the points and the
 * ink moves with them; it is the ink the eye lines up. */

export function PlayIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M7.5 6.6 16.5 12 7.5 17.4Z" />
    </svg>
  );
}

export function PauseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <rect x="7.5" y="5" width="3.5" height="14" rx="1.25" />
      <rect x="13" y="5" width="3.5" height="14" rx="1.25" />
    </svg>
  );
}
