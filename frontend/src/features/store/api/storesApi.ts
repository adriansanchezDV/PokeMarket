import { baseApi } from '@/services/api/baseApi';

import type { Store, StoreDetail, StoreProduct } from '../types/store.types';

export const storesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getStores: builder.query<Store[], void>({
      query: () => '/stores',
      providesTags: [{ type: 'StoreSales', id: 'list' }],
    }),

    getStoreById: builder.query<StoreDetail, number>({
      query: (id) => `/stores/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'StoreSales', id }],
    }),

    getStoreProducts: builder.query<StoreProduct[], number>({
      query: (id) => `/stores/${id}/products`,
      providesTags: (_result, _error, id) => [{ type: 'StoreProducts', id }],
    }),
  }),
});

export const { useGetStoresQuery, useGetStoreByIdQuery, useGetStoreProductsQuery } = storesApi;
