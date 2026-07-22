'use client';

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

export const resetStateAction = createAction('resetState');

export const rootReducer = combineReducers({
  [api.reducerPath]: api.reducer,
  session: sessionReducer,
  feedback: feedbackReducer,
});

export type RootReducerState = ReturnType<typeof rootReducer>;
