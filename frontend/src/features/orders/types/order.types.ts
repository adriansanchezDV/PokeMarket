import type { AddressFields } from '@/features/addresses/types/address.types';

export type OrderStatus = 'pending' | 'paid' | 'completed' | 'cancelled';
export type OrderItemStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface OrderItem {
  id: number;
  orderId: number;
  productId: number | null;
  sellerProfileId: number | null;
  unitPrice: string;
  quantity: number;
  productName: string;
  sellerName: string;
  condition: string;
  language: string;
  status: OrderItemStatus;
  created_at: string;
  updated_at: string | null;
}

export interface OrderRecord {
  id: number;
  userId: number;
  status: OrderStatus;
  total: string;
  shippingAddress: Partial<AddressFields> | null;
  created_at: string;
  updated_at: string | null;
}

export interface Order extends OrderRecord {
  items: OrderItem[];
}
