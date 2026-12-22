export function getHeroProgress(
  t: number
): number {
  return Math.max(
    0,
    Math.min(1, (t - 4.8) / 2.2)
  );
}