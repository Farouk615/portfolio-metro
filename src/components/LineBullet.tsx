/** A round metro-line bullet, like the letter signs on a subway map. */
export function LineBullet({ id, color, size = 22 }: { id: string; color: string; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-full font-display font-bold text-white"
      style={{ background: color, width: size, height: size, fontSize: size * 0.5 }}
      aria-hidden
    >
      {id}
    </span>
  );
}
