import type { CreateInvoiceRequest, PaymentModel } from '../types';
import type { CloudPaymentsClient, RequestOptions } from '../client';

export class OrdersService {
  constructor(private readonly client: CloudPaymentsClient) {}

  /** POST /orders/create */
  async createInvoice(data: CreateInvoiceRequest, options?: RequestOptions): Promise<PaymentModel> {
    return this.client.post<PaymentModel>('/orders/create', data, options);
  }

  /** POST /orders/cancel */
  async cancelInvoice(data: { InvoiceId: string }, options?: RequestOptions): Promise<unknown> {
    return this.client.post<unknown>('/orders/cancel', data, options);
  }
}
