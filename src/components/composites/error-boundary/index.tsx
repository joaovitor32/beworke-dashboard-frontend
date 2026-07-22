'use client';

import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';

import { Button } from '@heroui/react';

type ErrorBoundaryProps = {
  children: ReactNode;
  fallbackTitle?: string;
};

type ErrorBoundaryState = {
  hasError: boolean;
};

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('ErrorBoundary caught', error, info);
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="border-danger/30 bg-danger/5 flex flex-col items-center gap-3 rounded-xl border p-8 text-center">
          <h2 className="text-foreground text-lg font-semibold">
            {this.props.fallbackTitle ?? 'Algo deu errado'}
          </h2>
          <p className="text-default-500 text-sm">Tente novamente ou volte ao dashboard.</p>
          <Button onPress={() => this.setState({ hasError: false })} size="sm">
            Tentar novamente
          </Button>
        </div>
      );
    }

    return this.props.children;
  }
}
