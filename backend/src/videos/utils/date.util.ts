// Convierte fecha ISO a texto relativo
export function getTiempoRelativo(dateString: string): string {
  const now = new Date();
  const past = new Date(dateString);

  // Diferencia en milisegundos
  const diffMs = now.getTime() - past.getTime();

  // Convierte a diferentes unidades
  const minutes = Math.floor(diffMs / (1000 * 60));
  const hours = Math.floor(diffMs / (1000 * 60 * 60));
  const days = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  // Minutos
  if (minutes < 1) return 'Hace unos segundos';
  if (minutes === 1) return 'Hace 1 minuto';
  if (minutes < 60) return `Hace ${minutes} minutos`;

  // Horas
  if (hours === 1) return 'Hace 1 hora';
  if (hours < 24) return `Hace ${hours} horas`;

  // Días
  if (days === 1) return 'Hace 1 día';
  if (days < 7) return `Hace ${days} días`;

  // Semanas
  const weeks = Math.floor(days / 7);
  if (weeks === 1) return 'Hace 1 semana';
  if (days < 30) return `Hace ${weeks} semanas`;

  // Meses (aproximado)
  const months = Math.floor(days / 30);
  if (months === 1) return 'Hace 1 mes';
  if (days < 365) return `Hace ${months} meses`;

  // Años
  const years = Math.floor(days / 365);
  if (years === 1) return 'Hace 1 año';
  return `Hace ${years} años`;
}
