import { baseApi } from '@/services/api/baseApi';

import type { PokemonSet, SetDetail } from '../types/set.types';

export const setsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getSetById: builder.query<SetDetail, number>({
      query: (id) => `/sets/${id}`,
      providesTags: ['Sets'],
    }),
    getSets: builder.query<PokemonSet[], void>({
      query: () => '/sets',
      providesTags: ['Sets'],
    }),
  }),
});

export const { useGetSetsQuery, useGetSetByIdQuery } = setsApi;
