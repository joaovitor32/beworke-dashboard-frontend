'use client';

import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

export type FeedbackType = 'success' | 'error' | 'warning' | 'loading';

export type FeedbackItem = {
  id: string;
  type: FeedbackType;
  message: string;
};

export type FeedbackState = {
  queue: FeedbackItem[];
};

const initialState: FeedbackState = {
  queue: [],
};

type PushFeedbackPayload = {
  type: FeedbackType;
  message: string;
  id?: string;
};

const feedbackSlice = createSlice({
  name: 'feedback',
  initialState,
  reducers: {
    pushFeedback: (state, action: PayloadAction<PushFeedbackPayload>) => {
      state.queue.push({
        id: action.payload.id ?? crypto.randomUUID(),
        type: action.payload.type,
        message: action.payload.message,
      });
    },
    removeFeedback: (state, action: PayloadAction<string>) => {
      state.queue = state.queue.filter((item) => item.id !== action.payload);
    },
    clearFeedback: (state) => {
      state.queue = [];
    },
  },
});

export const { pushFeedback, removeFeedback, clearFeedback } = feedbackSlice.actions;

export const feedbackReducer = feedbackSlice.reducer;

export const feedbackSelectors = {
  selectQueue: (state: { feedback: FeedbackState }) => state.feedback.queue,
};
