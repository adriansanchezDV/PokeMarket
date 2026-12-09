import type { RootState } from '@/app/store/store';
import { baseApi } from '@/services/api/baseApi';
import { updateUser } from '@/features/auth/store/authSlice';
import type { UserProfile } from '@/features/auth/types/auth.types';
import type { UpdatedProfile, UpdateProfileInput } from '../types/profile.types';

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getMe: builder.query<UserProfile, number>({
      query: () => '/users/me',
      providesTags: (_result, _error, sessionId) => [{ type: 'User', id: sessionId }],
    }),
    updateProfile: builder.mutation<
      UpdatedProfile,
      { sessionId: number; changes: UpdateProfileInput }
    >({
      query: ({ changes }) => ({ url: '/users/me', method: 'PATCH', body: changes }),
      invalidatesTags: (result, _error, { sessionId }) =>
        result ? [{ type: 'User', id: sessionId }] : [],
      async onQueryStarted({ sessionId }, { dispatch, getState, queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          const { auth } = getState() as RootState;
          if (
            auth.sessionId !== sessionId ||
            auth.status !== 'authenticated' ||
            auth.user?.id !== data.id
          )
            return;
          const { fullName, email } = data;
          dispatch(
            usersApi.util.updateQueryData('getMe', sessionId, (profile) => {
              profile.fullName = fullName;
              profile.email = email;
              if (data.updatedAt !== undefined) profile.updated_at = data.updatedAt;
            }),
          );
          dispatch(updateUser({ user: { ...auth.user, fullName, email }, sessionId }));
        } catch {
          // El formulario conserva los datos y presenta el error de la mutación.
        }
      },
    }),
  }),
});

export const { useGetMeQuery, useUpdateProfileMutation } = usersApi;
