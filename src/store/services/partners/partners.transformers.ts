import { toAppProfile } from '../../slices/session.utils';
import type { ApiUser } from '../users/users.types';
import type { Partner } from './partners.types';

export function transformApiUserToPartner(user: ApiUser): Partner {
  return {
    id: user.id,
    code: user.code,
    name: user.name,
    email: user.email,
    phone: user.phone,
    status: user.status,
    emailStatus: user.emailStatus,
    platformRole: user.platformRole,
    profile: toAppProfile(user.platformRole) ?? 'PARTNER',
    createdAt: user.createdAt,
    updatedAt: user.updatedAt,
    avatarUrl: user.avatar?.url ?? null,
  };
}

export function transformApiUsersToPartners(users: ApiUser[]): Partner[] {
  return users.map(transformApiUserToPartner);
}

/** Partners in the business sense: users with platformRole USER. */
export function filterPartnerUsers(partners: Partner[]): Partner[] {
  return partners.filter((partner) => partner.platformRole === 'USER');
}
