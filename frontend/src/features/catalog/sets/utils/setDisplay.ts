const releaseDateFormatter = new Intl.DateTimeFormat('es-ES', {
  dateStyle: 'medium',
  timeZone: 'UTC',
});

export function formatReleaseDate(value: string | null) {
  if (!value) return null;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? null : releaseDateFormatter.format(date);
}

export function recentSetsFirst(
  a: { releaseDate: string | null },
  b: { releaseDate: string | null },
) {
  return (b.releaseDate ?? '').localeCompare(a.releaseDate ?? '');
}
