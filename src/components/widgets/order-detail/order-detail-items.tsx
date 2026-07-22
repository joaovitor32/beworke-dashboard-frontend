'use client';

import { ShoppingBag } from '@gravity-ui/icons';

import { Avatar, Card, Table } from '@heroui/react';

import type { OrderDetail } from '@/data/orders';
import { formatCurrency } from '@/utils';

interface OrderDetailItemsProps {
  order: OrderDetail;
}

export function OrderDetailItems({ order }: OrderDetailItemsProps) {
  return (
    <Card className="border-default-100 bg-background/50 border shadow-sm backdrop-blur-md">
      <Card.Header className="border-default-100 flex items-center gap-2 border-b px-6 py-4">
        <ShoppingBag className="text-primary size-5" />
        <h2 className="text-base font-semibold">Items Ordered</h2>
      </Card.Header>
      <Card.Content className="p-0">
        <Table className="shadow-none">
          <Table.ScrollContainer className="w-full">
            <Table.Content aria-label="Order Items">
              <Table.Header>
                <Table.Column id="product" isRowHeader>
                  Product
                </Table.Column>
                <Table.Column id="sku">SKU</Table.Column>
                <Table.Column id="price">Price</Table.Column>
                <Table.Column id="quantity">Quantity</Table.Column>
                <Table.Column id="total">Total</Table.Column>
              </Table.Header>
              <Table.Body items={order.products}>
                {(item) => (
                  <Table.Row key={item.sku}>
                    <Table.Cell>
                      <div className="flex items-center gap-3">
                        <Avatar className="size-10 rounded-lg">
                          <Avatar.Image alt={item.name} src={item.image} />
                          <Avatar.Fallback>
                            <ShoppingBag className="size-4" />
                          </Avatar.Fallback>
                        </Avatar>
                        <div className="flex min-w-0 flex-col">
                          <span className="text-foreground text-xs font-semibold">{item.name}</span>
                          <span className="text-muted text-2xs">{item.category}</span>
                        </div>
                      </div>
                    </Table.Cell>
                    <Table.Cell>
                      <span className="text-foreground font-mono text-xs">{item.sku}</span>
                    </Table.Cell>
                    <Table.Cell>
                      <span className="text-foreground text-xs font-medium">
                        {formatCurrency(item.price)}
                      </span>
                    </Table.Cell>
                    <Table.Cell>
                      <span className="text-foreground text-xs">{item.quantity}</span>
                    </Table.Cell>
                    <Table.Cell>
                      <span className="text-foreground text-xs font-semibold">
                        {formatCurrency(item.price * item.quantity)}
                      </span>
                    </Table.Cell>
                  </Table.Row>
                )}
              </Table.Body>
            </Table.Content>
          </Table.ScrollContainer>
        </Table>
      </Card.Content>
    </Card>
  );
}
