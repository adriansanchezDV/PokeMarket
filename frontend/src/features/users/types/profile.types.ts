import type { User } from '@/features/auth/types/auth.types';

export interface UpdateProfileInput {
  fullName?: string;
  email?: string;
}

export interface UpdatedProfile extends User {
  createdAt?: string;
  updatedAt?: string | null;
}
