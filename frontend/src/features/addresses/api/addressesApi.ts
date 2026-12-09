import { baseApi } from '@/services/api/baseApi';
import type { AddressInput, ShippingAddress } from '../types/address.types';

interface AddressKey {
  sessionId: number;
  addressId: number;
}

const base = '/shipping-addresses';

export const addressesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAddresses: builder.query<ShippingAddress[], number>({
      query: () => ({ url: base, timeout: 10000 }),
      providesTags: (_result, _error, sessionId) => [{ type: 'Addresses', id: sessionId }],
    }),
    getAddress: builder.query<ShippingAddress, AddressKey>({
      query: ({ addressId }) => base + '/' + addressId,
      providesTags: (_result, _error, { sessionId }) => [{ type: 'Addresses', id: sessionId }],
    }),
    createAddress: builder.mutation<ShippingAddress, { sessionId: number; address: AddressInput }>({
      query: ({ address }) => ({ url: base, method: 'POST', body: address }),
      invalidatesTags: (result, _error, { sessionId }) =>
        result ? [{ type: 'Addresses', id: sessionId }] : [],
    }),
    updateAddress: builder.mutation<
      ShippingAddress,
      AddressKey & { address: Partial<AddressInput> }
    >({
      query: ({ addressId, address }) => ({
        url: base + '/' + addressId,
        method: 'PATCH',
        body: address,
      }),
      invalidatesTags: (result, error, { sessionId }) =>
        result || error?.status === 404 ? [{ type: 'Addresses', id: sessionId }] : [],
    }),
    setDefaultAddress: builder.mutation<ShippingAddress, AddressKey>({
      query: ({ addressId }) => ({ url: base + '/' + addressId + '/default', method: 'PATCH' }),
      invalidatesTags: (result, error, { sessionId }) =>
        result || error?.status === 404 ? [{ type: 'Addresses', id: sessionId }] : [],
    }),
    deleteAddress: builder.mutation<{ message: string; address: ShippingAddress }, AddressKey>({
      query: ({ addressId }) => ({ url: base + '/' + addressId, method: 'DELETE' }),
      invalidatesTags: (result, error, { sessionId }) =>
        result || error?.status === 404 ? [{ type: 'Addresses', id: sessionId }] : [],
    }),
  }),
});

export const {
  useGetAddressesQuery,
  useGetAddressQuery,
  useCreateAddressMutation,
  useUpdateAddressMutation,
  useSetDefaultAddressMutation,
  useDeleteAddressMutation,
} = addressesApi;
