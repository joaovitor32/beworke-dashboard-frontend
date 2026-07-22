import type { Employee } from '@/data/employees';

import type { ApiUser } from './users.types';

const DEFAULT_AVATAR =
  'https://heroui-assets.nyc3.cdn.digitaloceanspaces.com/avatars/blue-light.jpg';

export function transformApiUserToEmployee(user: ApiUser): Employee {
  return {
    avatar: user.avatar?.url ?? DEFAULT_AVATAR,
    email: user.email,
    id: user.id,
    name: user.name,
    role: user.platformRole,
    workerId: user.code.startsWith('#') ? user.code : `#${user.code}`,
    workerType: user.status,
  };
}

export function transformApiUsersToEmployees(users: ApiUser[]): Employee[] {
  return users.map(transformApiUserToEmployee);
}
