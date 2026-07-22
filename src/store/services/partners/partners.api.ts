import { api } from '../api/base-api';
import type {
  MutationMessageResponse,
  UsersListParams,
  UsersListResponse,
} from '../users/users.types';
import { filterPartnerUsers, transformApiUsersToPartners } from './partners.transformers';
import type { Partner, PartnersListParams, UpdatePartnerStatusDto } from './partners.types';

export const partnersApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Lists users that act as partners (filters after transforming the response).
    getPartners: builder.query<Partner[], PartnersListParams | void>({
      query: (params) => ({
        url: '/users',
        params: {
          page: params?.page ?? 1,
          pageSize: params?.pageSize ?? 50,
          ...(params?.filter ? { filter: params.filter } : {}),
        },
      }),
      transformResponse: (response: UsersListResponse) =>
        filterPartnerUsers(transformApiUsersToPartners(response.data)),
      // Per-item + LIST tags to invalidate the list or a specific partner.
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Partners' as const, id })),
              { type: 'Partners', id: 'LIST' },
            ]
          : [{ type: 'Partners', id: 'LIST' }],
    }),
    // Finds a partner by id (API has no GET-by-id; filters the list instead).
    getPartnerById: builder.query<Partner, string>({
      async queryFn(id, _api, _extraOptions, baseQuery) {
        const result = await baseQuery({
          url: '/users',
          params: { page: 1, pageSize: 100 },
        });

        if (result.error) {
          return { error: result.error };
        }

        const response = result.data as UsersListResponse;
        const partner = transformApiUsersToPartners(response.data).find((item) => item.id === id);

        if (!partner) {
          return {
            error: {
              status: 404,
              data: { message: 'Partner não encontrado' },
            },
          };
        }

        return { data: partner };
      },
      providesTags: (_result, _error, id) => [{ type: 'Partners', id }],
    }),
    // Updates partner status and invalidates Partners + Users caches.
    updatePartnerStatus: builder.mutation<MutationMessageResponse, UpdatePartnerStatusDto>({
      query: ({ id, status }) => ({
        url: `/users/${id}`,
        method: 'PUT',
        body: { status },
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Partners', id },
        { type: 'Partners', id: 'LIST' },
        { type: 'Users', id },
        { type: 'Users', id: 'LIST' },
      ],
    }),
    // Lists all users shaped as Partner (without filtering to partners only).
    getAllUsersAsPartners: builder.query<Partner[], UsersListParams | void>({
      query: (params) => ({
        url: '/users',
        params: {
          page: params?.page ?? 1,
          pageSize: params?.pageSize ?? 50,
          ...(params?.filter ? { filter: params.filter } : {}),
        },
      }),
      transformResponse: (response: UsersListResponse) =>
        transformApiUsersToPartners(response.data),
      providesTags: [
        { type: 'Partners', id: 'LIST' },
        { type: 'Users', id: 'LIST' },
      ],
    }),
  }),
  overrideExisting: false,
});

export const {
  useGetPartnersQuery,
  useLazyGetPartnersQuery,
  useGetPartnerByIdQuery,
  useLazyGetPartnerByIdQuery,
  useUpdatePartnerStatusMutation,
  useGetAllUsersAsPartnersQuery,
} = partnersApi;

// Keep unused import used for typing clarity in consumers
export type { Partner };
