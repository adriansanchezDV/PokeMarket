export interface NotificationRecord {
  id: number;
  userId: number;
  senderId: number | null;
  productId: number | null;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string | null;
}

export interface NotificationEntry extends NotificationRecord {
  sender: { id: number; fullName: string | null } | null;
}
