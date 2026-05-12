import type { SberPayLinkRequest } from '../types';
import type { CloudPaymentsClient } from '../client';

export class SberPayService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /payments/qr/sberpay/link */
  async getLink(data: SberPayLinkRequest): Promise<{ PaymentLink: string }> {
    return this.client.post<{ PaymentLink: string }>(
      '/payments/qr/sberpay/link',
      data as unknown as Record<string, unknown>,
    );
  }
}
