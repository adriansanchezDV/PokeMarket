const date = new Intl.DateTimeFormat('es-ES', { dateStyle: 'medium' });
const dateTime = new Intl.DateTimeFormat('es-ES', { dateStyle: 'medium', timeStyle: 'short' });

export function formatAccountDate(value: string | null | undefined, withTime = false) {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : (withTime ? dateTime : date).format(parsed);
}
