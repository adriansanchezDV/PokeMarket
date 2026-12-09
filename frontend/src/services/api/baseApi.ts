import { createApi } from '@reduxjs/toolkit/query/react';

import { baseQueryWithAuth } from './baseQueryWithAuth';

export const baseApi = createApi({
  reducerPath: 'api',

  baseQuery: baseQueryWithAuth,

  tagTypes: [
    'User',
    'Products',
    'Cards',
    'CardOffers',
    'StoreProducts',
    'StoreSales',
    'Sets',
    'Favorites',
    'Cart',
    'Orders',
    'Addresses',
    'UnreadNotifications',
    'Notifications',
    'CatalogFilterOptions',
  ],

  endpoints: () => ({}),
});
