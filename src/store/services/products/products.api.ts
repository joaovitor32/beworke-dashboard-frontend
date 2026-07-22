import { api } from '../api/base-api';
import type {
  MutationMessageResponse,
  ProductsListParams,
  ProductsListResponse,
  UpdateProductUsersDto,
} from './products.types';

export const productsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Lists products with pagination and optional filter.
    getProducts: builder.query<ProductsListResponse, ProductsListParams | void>({
      query: (params) => ({
        url: '/products',
        params: {
          page: params?.page ?? 1,
          pageSize: params?.pageSize ?? 10,
          ...(params?.filter ? { filter: params.filter } : {}),
        },
      }),
      // Per-product + LIST tags to invalidate the list or a specific item.
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'Products' as const, id })),
              { type: 'Products', id: 'LIST' },
            ]
          : [{ type: 'Products', id: 'LIST' }],
    }),
    // Associates/updates users linked to a product.
    updateProductUsers: builder.mutation<MutationMessageResponse, UpdateProductUsersDto>({
      query: ({ id, userIds }) => ({
        url: `/products/users/${id}`,
        method: 'PUT',
        body: { userIds },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Products', id },
        { type: 'Products', id: 'LIST' },
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetProductsQuery,
  useLazyGetProductsQuery,
  useUpdateProductUsersMutation,
} = productsApi;
