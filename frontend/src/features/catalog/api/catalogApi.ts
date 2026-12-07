import { baseApi } from '@/services/api/baseApi';
import type { CatalogFilterOptions } from '../types/catalog.types';

export const catalogApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCatalogFilterOptions: builder.query<CatalogFilterOptions, void>({
      query: () => '/catalog/filter-options',
      keepUnusedDataFor: 60,
      providesTags: ['CatalogFilterOptions'],
    }),
  }),
});

export const { useGetCatalogFilterOptionsQuery } = catalogApi;
