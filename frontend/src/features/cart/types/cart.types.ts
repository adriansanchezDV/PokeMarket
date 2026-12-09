import type { ProductDetailCard } from '@/features/products/types/product.types';

export interface CartLineRecord {
  id: number;
  cartId: number;
  productId: number;
  quantity: number;
}

export interface CartProduct {
  id: number;
  sellerProfileId: number;
  price: string;
  condition: string;
  language: string;
  stock: number;
  isActive: boolean;
  availability: 'inactive' | 'out_of_stock' | 'available';
  card: ProductDetailCard | null;
  sellerProfile: { id: number; storeName: string; isActive: boolean } | null;
}

export interface CartLine extends CartLineRecord {
  product: CartProduct | null;
}

export interface Cart {
  id: number | null;
  items: CartLine[];
}
