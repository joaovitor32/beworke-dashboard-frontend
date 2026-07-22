# Exemplo: RTK Query

Toda HTTP client-side passa pelo slice central e endpoints injetados por domínio.

## Registro de endpoints

```ts
// src/store/root-reducer.ts
import { combineReducers, createAction } from '@reduxjs/toolkit';

import { api } from '@/store/services/api/base-api';
import '@/store/services/auth';
import '@/store/services/invitations';
import '@/store/services/orders';
import '@/store/services/partners';
import '@/store/services/products';
import '@/store/services/users';
import { feedbackReducer } from '@/store/slices/feedback.slice';
import { sessionReducer } from '@/store/slices/session.slice';

export const rootReducer = combineReducers({
  [api.reducerPath]: api.reducer,
  session: sessionReducer,
  feedback: feedbackReducer,
});
```

Preferir imports de barrel: `import '@/store/services/auth'`.

## Mutation com side-effect (auth)

```ts
signIn: builder.mutation<SignInResponse, SignInDto>({
  query: (body) => ({
    url: '/auth/login',
    method: 'POST',
    body,
  }),
  async onQueryStarted(_arg, { dispatch, queryFulfilled }) {
    try {
      const { data } = await queryFulfilled;

      if (data.token && data.user) {
        setAuthCookie(data.token);
        dispatch(setSession({ user: data.user, token: data.token }));
        window.location.href = '/';
      }
    } catch {
      // Error surfaced to the form via isError / unwrap()
    }
  },
}),
```

## Consumo em componente

```tsx
import { useSignInMutation } from '@/store/services/auth';
import { useGetUsersQuery } from '@/store/services/users';

function Example() {
  const [signIn, { isLoading }] = useSignInMutation();
  const { data, refetch } = useGetUsersQuery({ page: 1 });

  return null;
}
```

## Tags e invalidação

Ver [cache-strategy.md](../cache-strategy.md).

## Import correto

```ts
// ✅ domínio explícito
// ✅ agregador store (aceitável em infra/providers)
import { api } from '@/store/services';
import { useGetUsersQuery } from '@/store/services/users';
```
