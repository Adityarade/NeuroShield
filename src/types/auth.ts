export type UserRole = 'SOC_ANALYST' | 'OT_ENGINEER' | 'CISO_ADMIN';

export interface UserAccount {
  id: string;
  username: string;
  fullName: string;
  email: string;
  role: UserRole;
  createdAt?: string;
  lastLogin?: string;
}

export interface AuthResponse {
  token: string;
  user: UserAccount;
  message?: string;
}
