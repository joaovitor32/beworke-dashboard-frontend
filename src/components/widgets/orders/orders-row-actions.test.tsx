import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { OrdersRowActions } from './orders-row-actions';

describe('OrdersRowActions Control Layout', () => {
  it('should embed the exact order reference and mount accessibility actions onto the DOM', () => {
    const targetOrderId = 'ord_chavez_999';
    const onView = vi.fn();

    const { container } = render(
      <OrdersRowActions onView={onView} orderId={targetOrderId} />,
    );

    const actionWrapper = container.querySelector('[data-order-id]');
    expect(actionWrapper).toBeInTheDocument();
    expect(actionWrapper).toHaveAttribute('data-order-id', targetOrderId);

    expect(screen.getByLabelText('View order')).toBeInTheDocument();
    expect(screen.getByLabelText('Edit order')).toBeInTheDocument();
    expect(screen.getByLabelText('Delete order')).toBeInTheDocument();
  });
});
