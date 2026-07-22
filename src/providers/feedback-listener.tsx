'use client';

import { useEffect, useRef } from 'react';

import { toast } from '@heroui/react';

import { useAppDispatch, useAppSelector } from '@/store/hooks';
import {
  feedbackSelectors,
  removeFeedback,
} from '@/store/slices/feedback.slice';
import type { FeedbackItem } from '@/store/slices/feedback.slice';

function showToast(item: FeedbackItem): void {
  switch (item.type) {
    case 'success':
      toast.success(item.message);
      break;
    case 'warning':
      toast.warning(item.message);
      break;
    case 'loading':
      toast(item.message, { isLoading: true });
      break;
    case 'error':
    default:
      toast.danger(item.message);
      break;
  }
}

/**
 * Reads the Redux feedback queue and renders HeroUI toasts.
 * Middleware/mutations only push to the queue — UI lives here.
 */
export function FeedbackListener() {
  const dispatch = useAppDispatch();
  const queue = useAppSelector(feedbackSelectors.selectQueue);
  const seenIds = useRef(new Set<string>());

  useEffect(() => {
    for (const item of queue) {
      if (seenIds.current.has(item.id)) continue;

      seenIds.current.add(item.id);
      showToast(item);
      dispatch(removeFeedback(item.id));
    }
  }, [dispatch, queue]);

  return null;
}

export default FeedbackListener;
