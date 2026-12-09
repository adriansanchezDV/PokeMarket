export interface AddressFields {
  recipientName: string;
  street: string;
  city: string;
  postalCode: string;
  province: string;
  country: string;
  phone: string;
}

export type AddressInput = AddressFields & { isDefault?: boolean };

export interface ShippingAddress extends AddressFields {
  id: number;
  userId: number;
  isDefault: boolean;
  created_at: string;
  updated_at: string | null;
}
