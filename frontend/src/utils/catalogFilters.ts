import type { ProductsFilters } from '@/features/products/types/product.types';
const exactMatchFields = new Set(['category', 'rarity', 'type', 'condition', 'language']);
export const cardFields = {
  search: 'Nombre o búsqueda',
  rarity: 'Rareza',
  category: 'Categoría',
  number: 'Número de carta',
  artist: 'Artista',
  type: 'Tipo Pokémon',
  minHp: 'HP mínimo',
  maxHp: 'HP máximo',
};
export function parseCatalogFilters(
  params: URLSearchParams,
  products = false,
  displayNames: Partial<Record<string, string>> = {},
) {
  const query: ProductsFilters = { page: 1, limit: 20 };
  const errors: string[] = [];
  const labels: Record<string, string> = {
    ...cardFields,
    setId: 'Expansión',
    page: 'Página',
    limit: 'Resultados por página',
    ...(products
      ? {
          cardId: 'Carta (ID local)',
          sellerProfileId: 'Vendedor',
          minPrice: 'Precio mínimo',
          maxPrice: 'Precio máximo',
          condition: 'Estado',
          language: 'Idioma',
          sort: 'Ordenar por',
          order: 'Orden',
        }
      : {}),
  };
  const values: Record<string, string> = {};
  for (const key of Object.keys(labels)) {
    const raw = params.get(key);
    if (raw === null) continue;
    const value = exactMatchFields.has(key) ? raw : raw.trim();
    values[key] = value;
    if (params.getAll(key).length > 1) errors.push(labels[key] + ': parámetro repetido.');
    if (
      [
        'setId',
        'cardId',
        'sellerProfileId',
        'minHp',
        'maxHp',
        'minPrice',
        'maxPrice',
        'page',
        'limit',
      ].includes(key)
    ) {
      const n = Number(value);
      const decimal = key === 'minPrice' || key === 'maxPrice';
      const min = decimal || key === 'minHp' || key === 'maxHp' ? 0 : 1;
      if (
        !value ||
        !Number.isFinite(n) ||
        (!decimal && !Number.isSafeInteger(n)) ||
        n < min ||
        (key === 'limit' && n > 100)
      )
        errors.push(labels[key] + ': valor inválido.');
      else Object.assign(query, { [key]: n });
    } else if (key !== 'sort' && key !== 'order' && value) Object.assign(query, { [key]: value });
  }
  if (query.minHp !== undefined && query.maxHp !== undefined && query.minHp > query.maxHp)
    errors.push('El HP mínimo no puede superar el máximo.');
  if (
    query.minPrice !== undefined &&
    query.maxPrice !== undefined &&
    query.minPrice > query.maxPrice
  )
    errors.push('El precio mínimo no puede superar el máximo.');
  if (products) {
    const sort = values.sort ?? 'createdAt';
    const order = (values.order ?? 'DESC').toUpperCase();
    if (sort === 'id' || sort === 'price' || sort === 'stock' || sort === 'createdAt')
      query.sort = sort;
    else errors.push('Ordenación inválida.');
    if (order === 'ASC' || order === 'DESC') query.order = order;
    else errors.push('Dirección de orden inválida.');
  }
  const active = Object.entries(values)
    .filter(([key, value]) => value && !['page', 'limit', 'sort', 'order'].includes(key))
    .map(([key, value]) => labels[key] + ': ' + (displayNames[key] ?? value).trim());
  return { query, errors, values, active };
}
export function applyCatalogFilters(values: Record<string, string>) {
  const params = new URLSearchParams();
  for (const [k, v] of Object.entries(values))
    if (v.trim() && k !== 'page') params.set(k, exactMatchFields.has(k) ? v : v.trim());
  params.set('page', '1');
  return params;
}
