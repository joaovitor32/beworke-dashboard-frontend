export { api, apiTagTypes } from './api/base-api';
export type { ApiTagType } from './api/base-api';
export { baseQueryWithReauth, generateRequestId, resolveBaseUrl } from './api/base-query';
export type { ApiExtraOptions, RequestHeadersContext } from './api/types';

export { authApi, useGetSessionQuery, useLazyGetSessionQuery, useSignInMutation } from './auth';
export type {
  PlatformRole,
  Session,
  SessionResponse,
  SignInDto,
  SignInResponse,
  User,
  UserPhone,
  UserStatus,
} from './auth';

export {
  invitationsApi,
  useCreateInviteMutation,
  useRegisterWithInviteMutation,
} from './invitations';
export type {
  CreateInviteResponse,
  RegisterWithInviteDto,
  RegisterWithInviteResponse,
} from './invitations';

export {
  ordersApi,
  transformApiOrder,
  transformApiOrderDetail,
  transformApiOrders,
  deriveOrdersMetrics,
  filterOrdersByAffiliateUserId,
  isOrderOwnedByAffiliate,
  useAssociateOrderAffiliateMutation,
  useGetOrderByIdQuery,
  useGetOrdersQuery,
  useLazyGetOrderByIdQuery,
  useLazyGetOrdersQuery,
} from './orders';
export type {
  ApiOrder,
  DerivedOrdersMetrics,
  OrdersListParams,
  OrdersListResponse,
} from './orders';

export {
  filterPartnerUsers,
  partnersApi,
  transformApiUserToPartner,
  transformApiUsersToPartners,
  useGetAllUsersAsPartnersQuery,
  useGetPartnerByIdQuery,
  useGetPartnersQuery,
  useLazyGetPartnerByIdQuery,
  useLazyGetPartnersQuery,
  useUpdatePartnerStatusMutation,
} from './partners';
export type {
  Partner,
  PartnerMetrics,
  PartnerStatus,
  PartnersListParams,
  UpdatePartnerStatusDto,
} from './partners';

export {
  productsApi,
  useGetProductsQuery,
  useLazyGetProductsQuery,
  useUpdateProductUsersMutation,
} from './products';
export type { ApiProduct, ProductsListParams, ProductsListResponse } from './products';

export {
  transformApiUserToEmployee,
  transformApiUsersToEmployees,
  useCreateUserMutation,
  useDeleteUserMutation,
  useGetUsersQuery,
  useInviteUserMutation,
  useLazyGetUsersQuery,
  useUpdateUserMutation,
  usersApi,
} from './users';
export type {
  ApiUser,
  CreateUserDto,
  UpdateUserDto,
  UsersListParams,
  UsersListResponse,
} from './users';

export { createEventSourceSubscription, createWebSocketSubscription } from './realtime';
export type {
  RealtimeChannel,
  RealtimeEvent,
  RealtimeSubscriptionOptions,
  SseSubscriptionOptions,
  WebSocketSubscriptionOptions,
} from './realtime';
