export interface CatalogFilterOptions {
  cards: {
    categories: string[];
    types: string[];
    rarities: string[];
  };
  products: {
    conditions: string[];
    languages: string[];
  };
}
