export type CreateInviteResponse = {
  codeIntern: string;
  message: string;
  code: string;
};

export type RegisterWithInviteDto = {
  name: string;
  email: string;
  password: string;
  verifyPassword: string;
  inviteCode: string;
  phone?: string;
};

export type RegisterWithInviteResponse = {
  codeIntern: string;
  message: string;
};
