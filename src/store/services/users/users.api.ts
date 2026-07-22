import { api } from '../api/base-api';
import type {
  CreateUserDto,
  InviteUserResponse,
  MutationMessageResponse,
  UpdateUserDto,
  UsersListParams,
  UsersListResponse,
} from './users.types';

export const usersApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Lists users with pagination and optional filter.
    getUsers: builder.query<UsersListResponse, UsersListParams | void>({
      query: (params) => ({
        url: '/users',
        params: {
          page: params?.page ?? 1,
          pageSize: params?.pageSize ?? 10,
          ...(params?.filter ? { filter: params.filter } : {}),
        },
      }),
      // Per-user + LIST tags to invalidate the list or a specific item.
      providesTags: (result) =>
        result
          ? [
              ...result.data.map(({ id }) => ({ type: 'Users' as const, id })),
              { type: 'Users', id: 'LIST' },
            ]
          : [{ type: 'Users', id: 'LIST' }],
    }),
    // Creates a new user and refreshes the cached list.
    createUser: builder.mutation<MutationMessageResponse, CreateUserDto>({
      query: (body) => ({
        url: '/users',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Users', id: 'LIST' }],
    }),
    // Updates a user and invalidates the item + list.
    updateUser: builder.mutation<MutationMessageResponse, UpdateUserDto>({
      query: ({ id, ...body }) => ({
        url: `/users/${id}`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Users', id },
        { type: 'Users', id: 'LIST' },
      ],
    }),
    // Deletes a user and invalidates the item + list.
    deleteUser: builder.mutation<MutationMessageResponse, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _error, id) => [
        { type: 'Users', id },
        { type: 'Users', id: 'LIST' },
      ],
    }),
    // Creates a user invite (token/link).
    inviteUser: builder.mutation<InviteUserResponse, void>({
      query: () => ({
        url: '/users/invite',
        method: 'POST',
      }),
    }),
  }),
  overrideExisting: false,
});

export const {
  useCreateUserMutation,
  useDeleteUserMutation,
  useGetUsersQuery,
  useInviteUserMutation,
  useLazyGetUsersQuery,
  useUpdateUserMutation,
} = usersApi;
