function normalizeInput(value: string) {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLocaleLowerCase('es');
}

export function matchesLocalSearch(search: string, ...fields: (string | null | undefined)[]) {
  const term = normalizeInput(search.trim());
  return !term || fields.some((field) => field != null && normalizeInput(field).includes(term));
}
