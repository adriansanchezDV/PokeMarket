import type {
  Product,
  ProductDetailCard,
  ProductSeller,
} from '@/features/products/types/product.types';

export type FavoriteAvailability = 'available' | 'out_of_stock' | 'inactive';

export interface FavoriteRecord {
  id: number;
  productId: number;
}

export interface Favorite extends FavoriteRecord {
  createdAt: string;
  product: Pick<
    Product,
    | 'id'
    | 'sellerProfileId'
    | 'cardId'
    | 'price'
    | 'stock'
    | 'condition'
    | 'language'
    | 'isActive'
    | 'description'
  > & {
    card: ProductDetailCard | null;
    sellerProfile: (ProductSeller & { isActive: boolean }) | null;
    availability: FavoriteAvailability;
  };
}

export interface ChangeFavorite {
  sessionId: number;
  productId: number;
  save: boolean;
}
