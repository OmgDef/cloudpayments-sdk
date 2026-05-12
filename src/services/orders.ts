import type { CreateInvoiceRequest, PaymentModel } from '../types';
import type { CloudPaymentsClient } from '../client';

export class OrdersService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /orders/create */
  async createInvoice(data: CreateInvoiceRequest): Promise<PaymentModel> {
    return this.client.post<PaymentModel>(
      '/orders/create',
      data as unknown as Record<string, unknown>,
    );
  }
}
