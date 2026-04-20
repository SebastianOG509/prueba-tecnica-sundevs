// Calcula el nivel de hype de un video
export function calcularHype(
  likes: number,
  comments: number | null,
  views: number,
  title: string,
): number {
  // Comments deshabilitados = hype 0
  if (comments === null) return 0;

  // Evitar división por cero
  if (views === 0) return 0;

  // Fórmula base: (likes + comments) / views
  let hype = (likes + comments) / views;

  // Tutorial multiplica x2
  if (title?.toLowerCase().includes('tutorial')) {
    hype *= 2;
  }

  return Number(hype.toFixed(2));
}
