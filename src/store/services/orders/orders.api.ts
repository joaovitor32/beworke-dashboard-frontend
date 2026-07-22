import { api } from '../api/base-api';
import type {
  ApiOrder,
  ApiSuccessMessage,
  AssociateOrderAffiliateDto,
  OrdersListParams,
  OrdersListResponse,
} from './orders.types';

export const ordersApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Lists orders with pagination and optional filter.
    getOrders: builder.query<OrdersListResponse, OrdersListParams | void>({
      query: (params) => ({
        url: '/orders',
        params: {
          page: params?.page ?? 1,
          pageSize: params?.pageSize ?? 10,
          ...(params?.filter ? { filter: params.filter } : {}),
        },
      }),
      // Per-order + LIST tags to invalidate the list or a specific item.
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'Orders' as const, id })),
              { type: 'Orders', id: 'LIST' },
            ]
          : [{ type: 'Orders', id: 'LIST' }],
    }),
    // Fetches a single order by id.
    getOrderById: builder.query<ApiOrder, string>({
      query: (id) => `/orders/${id}`,
      providesTags: (_result, _error, id) => [{ type: 'Orders', id }],
    }),
    // Associates an affiliate/user with an order.
    associateOrderAffiliate: builder.mutation<ApiSuccessMessage, AssociateOrderAffiliateDto>({
      query: ({ id, ...body }) => ({
        url: `/orders/users/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Orders', id },
        { type: 'Orders', id: 'LIST' },
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useAssociateOrderAffiliateMutation,
  useGetOrderByIdQuery,
  useGetOrdersQuery,
  useLazyGetOrderByIdQuery,
  useLazyGetOrdersQuery,
} = ordersApi;
