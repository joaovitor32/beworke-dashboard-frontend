import type { PaginatedResponse, PaginationParams } from '../types';

export type ApiProduct = {
  id: string;
  title: string;
  description: string;
  value: number;
  workspaceId: string;
  createdAt: string;
  updatedAt: string;
  image: {
    url: string;
  };
};

export type ProductsListParams = PaginationParams & {
  filter?: string;
};

export type ProductsListResponse = PaginatedResponse<ApiProduct>;

export type UpdateProductUsersDto = {
  id: string;
  userIds: string[];
};

export type MutationMessageResponse = {
  codeIntern: string;
  message: string;
};
