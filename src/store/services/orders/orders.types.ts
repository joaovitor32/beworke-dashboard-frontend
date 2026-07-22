import type { PaginatedResponse, PaginationParams } from '../types';

export type ApiPaymentMethod = 'PIX' | 'CREDIT_CARD' | 'DEBIT_CARD' | 'BOLETO';
export type ApiOrderType = 'UNIQUE' | 'RECURRING';

export type ApiOrderAddress = {
  id: string;
  createdAt: string;
  updatedAt: string;
  userId: string | null;
  number: string;
  zip: string;
  street: string;
  complement: string | null;
  neighborhood: string;
  city: string;
  state: string;
  orderId: string | null;
};

export type ApiOrderCustomer = {
  email: string;
  name: string;
  phone: string | null;
  address: ApiOrderAddress | null;
};

export type ApiOrderAffiliateUser = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  avatar: string;
};

export type ApiOrderAffiliate = {
  valueGross: number;
  valueNet: number;
  user: ApiOrderAffiliateUser;
};

export type ApiOrderProducer = {
  valueGross: number;
  valueNet: number;
  valueFee: number;
};

export type ApiOrderProduct = {
  id: string;
  createdAt: string;
  updatedAt: string;
  productId: string;
  orderId: string;
  image: {
    url: string;
  };
};

export type ApiOrderUtm = {
  campaign: string | null;
  content: string | null;
  medium: string | null;
  source: string | null;
  term: string | null;
};

export type ApiOrder = {
  id: string;
  createdAt: string;
  updatedAt: string;
  orderNumber: string;
  checkoutUrl: string | null;
  paidAt: string | null;
  ip: string | null;
  userAgent: string | null;
  currency: string;
  type: ApiOrderType;
  paymentMethod: ApiPaymentMethod;
  userId?: string;
  workspaceId?: string;
  producer: ApiOrderProducer;
  affiliate: ApiOrderAffiliate;
  customer: ApiOrderCustomer;
  utm: ApiOrderUtm;
  products: ApiOrderProduct[];
};

export type OrdersListParams = PaginationParams & {
  filter?: string;
};

export type OrdersListResponse = PaginatedResponse<ApiOrder>;

export type AssociateOrderAffiliateDto = {
  id: string;
  userId: string;
  affiliateValueGross: number | null;
  affiliateValueNet: number | null;
};

export type ApiSuccessMessage = {
  codeIntern: string;
  message: string;
};
