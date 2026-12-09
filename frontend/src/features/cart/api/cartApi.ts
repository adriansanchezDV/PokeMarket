import { baseApi } from '@/services/api/baseApi';
import type { Cart, CartLineRecord } from '../types/cart.types';

export type CartAction =
  | { kind: 'add' | 'remove'; productId: number }
  | { kind: 'quantity'; productId: number; quantity: number }
  | { kind: 'clear' };

export const cartMutationKey = (sessionId: number) => 'cart:' + sessionId;

export const cartApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getCart: builder.query<Cart, number>({
      query: () => ({ url: '/cart', timeout: 10000 }),
      providesTags: (_result, _error, sessionId) => [{ type: 'Cart', id: sessionId }],
    }),
    changeCart: builder.mutation<CartLineRecord | null, CartAction & { sessionId: number }>({
      query: (action) => {
        const url = action.kind === 'clear' ? '/cart' : '/cart/items/' + action.productId;
        if (action.kind === 'add') return { url, method: 'POST', timeout: 15000 };
        if (action.kind === 'quantity') {
          return { url, method: 'PATCH', body: { quantity: action.quantity }, timeout: 15000 };
        }
        return { url, method: 'DELETE', timeout: 15000 };
      },
      invalidatesTags: (_result, _error, { sessionId }) => [{ type: 'Cart', id: sessionId }],
    }),
  }),
});

export const { useGetCartQuery, useChangeCartMutation } = cartApi;
