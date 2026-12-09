import { baseApi } from '@/services/api/baseApi';
import type { ChangeFavorite, Favorite, FavoriteRecord } from '../types/favorite.types';

export const favoritesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getFavorites: builder.query<Favorite[], number>({
      query: () => '/favorites',
      providesTags: (_result, _error, sessionId) => [{ type: 'Favorites', id: sessionId }],
    }),
    changeFavorite: builder.mutation<FavoriteRecord | null, ChangeFavorite>({
      query: ({ productId, save }) => ({
        url: '/favorites/' + productId,
        method: save ? 'POST' : 'DELETE',
      }),
      invalidatesTags: (_result, error, { sessionId }) =>
        !error || error.status === 404 || error.status === 409
          ? [{ type: 'Favorites', id: sessionId }, 'Products']
          : [],
    }),
  }),
});

export const { useGetFavoritesQuery, useChangeFavoriteMutation } = favoritesApi;
