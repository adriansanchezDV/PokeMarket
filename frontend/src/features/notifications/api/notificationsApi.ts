import { baseApi } from '@/services/api/baseApi';
import type { NotificationEntry, NotificationRecord } from '../types/notification.types';

function notificationTags(sessionId: number) {
  return [
    { type: 'Notifications', id: sessionId },
    { type: 'UnreadNotifications', id: sessionId },
  ] as const;
}

export const notificationsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<NotificationEntry[], number>({
      query: () => '/notifications',
      providesTags: (_result, _error, sessionId) => [{ type: 'Notifications', id: sessionId }],
    }),
    getUnreadCount: builder.query<{ count: number }, number>({
      query: () => '/notifications/unread-count',
      providesTags: (_result, _error, sessionId) => [
        { type: 'UnreadNotifications', id: sessionId },
      ],
    }),
    markNotificationRead: builder.mutation<
      NotificationRecord,
      { sessionId: number; notificationId: number }
    >({
      query: ({ notificationId }) => ({
        url: '/notifications/' + notificationId + '/read',
        method: 'PATCH',
      }),
      invalidatesTags: (result, error, { sessionId }) =>
        result || error?.status === 404 ? notificationTags(sessionId) : [],
    }),
    markAllNotificationsRead: builder.mutation<{ message: string; updatedCount: number }, number>({
      query: () => ({ url: '/notifications/read-all', method: 'PATCH' }),
      invalidatesTags: (result, _error, sessionId) => (result ? notificationTags(sessionId) : []),
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetUnreadCountQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
} = notificationsApi;
