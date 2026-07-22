'use client';

import { Toast } from '@heroui/react';

import FeedbackListener from './feedback-listener';
import SessionProvider from './session-provider';
import StoreProvider from './store-provider';
import ThemeProvider from './theme-provider';

type AppProvidersProps = {
  children: React.ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <StoreProvider>
      <ThemeProvider>
        <SessionProvider>
          {children}
          <FeedbackListener />
          <Toast.Provider placement="bottom" />
        </SessionProvider>
      </ThemeProvider>
    </StoreProvider>
  );
}

export default AppProviders;
