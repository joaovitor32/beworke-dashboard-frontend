import type { PlatformRole, UserEmailStatus, UserStatus } from '../auth/auth.types';
import type { PaginationParams } from '../types';
import type { AppProfile } from '../../slices/session.utils';

export type PartnerStatus = UserStatus;

export type Partner = {
  id: string;
  code: string;
  name: string;
  email: string;
  phone: string | null;
  status: PartnerStatus;
  emailStatus: UserEmailStatus;
  platformRole: PlatformRole;
  profile: AppProfile;
  createdAt: string;
  updatedAt: string;
  avatarUrl: string | null;
};

export type PartnersListParams = PaginationParams & {
  filter?: string;
};

export type UpdatePartnerStatusDto = {
  id: string;
  status: PartnerStatus;
};

export type PartnerMetrics = {
  totalOrders: number;
  totalRevenue: number;
  averageTicket: number;
};
