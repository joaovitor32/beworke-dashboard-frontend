import type { PlatformRole, UserEmailStatus, UserStatus } from '../auth/auth.types';
import type { PaginatedResponse, PaginationParams } from '../types';

export type ApiUserAvatar = {
  url: string;
} | null;

export type ApiUser = {
  id: string;
  code: string;
  name: string;
  email: string;
  phone: string | null;
  status: UserStatus;
  emailStatus: UserEmailStatus;
  platformRole: PlatformRole;
  createdAt: string;
  updatedAt: string;
  avatar: ApiUserAvatar;
};

export type UsersListParams = PaginationParams & {
  filter?: string;
};

export type UsersListResponse = PaginatedResponse<ApiUser>;

export type CreateUserDto = {
  name: string;
  email: string;
  password: string;
  verifyPassword: string;
  inviteCode: string;
  phone?: string;
};

export type UpdateUserDto = {
  id: string;
  name?: string;
  avatar?: string;
  phone?: string;
  status?: UserStatus;
  password?: string;
  verifyPassword?: string;
};

export type InviteUserResponse = {
  codeIntern: string;
  message: string;
  code: string;
};

export type MutationMessageResponse = {
  codeIntern: string;
  message: string;
  id?: string;
};
