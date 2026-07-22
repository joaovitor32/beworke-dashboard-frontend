export type UserPhone = {
  country: string;
  ddd: string;
  number: string;
};

export type UserStatus = 'ACTIVE' | 'INACTIVE' | 'BANNED';
export type UserEmailStatus = 'VERIFIED' | 'NOT_VERIFIED';
export type PlatformRole = 'USER' | 'ROOT' | 'ADMIN';

export type UserSecuritySettings = {
  allowedMethods: {
    email: boolean;
    phone: boolean;
    authenticator: boolean;
  };
  defaultMethod: 'EMAIL' | 'PHONE' | 'AUTHENTICATOR';
  scopes: {
    needed: {
      login: boolean;
      passwordChange: boolean;
    };
  };
};

export type User = {
  id: string;
  code: string;
  name: string;
  email: string;
  phone: UserPhone | null;
  status: UserStatus;
  emailStatus: UserEmailStatus;
  platformRole: PlatformRole;
  createdAt: string;
  updatedAt: string;
  securitySettings?: UserSecuritySettings | null;
};

export type Session = {
  user: User;
  token: string;
} | null;

export type SignInDto = {
  email: string;
  password: string;
};

export type SignInResponse = {
  user: User;
  token: string;
};

export type SessionResponse = {
  user: User;
  token: string;
};
