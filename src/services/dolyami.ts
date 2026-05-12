import type { DolyamiPayRequest } from '../types';
import type { CloudPaymentsClient } from '../client';

export class DolyamiService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /payments/altpay/pay */
  async pay(data: DolyamiPayRequest): Promise<{ PaymentLink: string }> {
    return this.client.post<{ PaymentLink: string }>(
      '/payments/altpay/pay',
      data as unknown as Record<string, unknown>,
    );
  }
}
