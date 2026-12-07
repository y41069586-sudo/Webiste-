/**
 * Gemeinsamer Zustand zwischen HTML und WebGL-Szene. Bewusst ein veränderliches Objekt:
 * Maus- und Schrittwerte ändern sich oft und dürfen keine React-Renders auslösen.
 */
export const motion = {
  reduced: false,
  /** Normalisierte Mausposition −1 … 1 */
  pointer: { x: 0, y: 0 },
  /** Aktiver Schritt im Ablauf (0–2), vom HTML gesetzt */
  step: 0,
};

export const clamp01 = (t: number) => (t < 0 ? 0 : t > 1 ? 1 : t);
export const smooth = (t: number) => t * t * (3 - 2 * t);
