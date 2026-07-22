import { api } from '../api/base-api';
import type {
  CreateInviteResponse,
  RegisterWithInviteDto,
  RegisterWithInviteResponse,
} from './invitations.types';

export const invitationsApi = api.injectEndpoints({
  endpoints: (builder) => ({
    // Creates a new invite and invalidates the partners list.
    createInvite: builder.mutation<CreateInviteResponse, void>({
      query: () => ({
        url: '/users/invite',
        method: 'POST',
      }),
      invalidatesTags: [{ type: 'Partners', id: 'LIST' }],
    }),
    // Registers via invite (public — no auth header).
    registerWithInvite: builder.mutation<RegisterWithInviteResponse, RegisterWithInviteDto>({
      query: (body) => ({
        url: '/users',
        method: 'POST',
        body,
      }),
      // Registration has no session yet; do not send Authorization.
      extraOptions: { skipAuth: true },
      invalidatesTags: [{ type: 'Partners', id: 'LIST' }, { type: 'Users', id: 'LIST' }],
    }),
  }),
  overrideExisting: false,
});

export const { useCreateInviteMutation, useRegisterWithInviteMutation } = invitationsApi;
