/** Bildmarke: drei versetzte Seiten – das Motiv der 3D-Szene als Zeichen. */
export function Logo({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="3" y="9" width="17" height="20" rx="2.5" stroke="currentColor" strokeOpacity=".35" strokeWidth="1.6" />
      <rect x="8" y="6" width="17" height="20" rx="2.5" stroke="currentColor" strokeOpacity=".6" strokeWidth="1.6" />
      <rect x="13" y="3" width="16" height="20" rx="2.5" fill="currentColor" />
    </svg>
  );
}
