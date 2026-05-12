import type { SbpLinkRequest } from '../types';
import type { CloudPaymentsClient } from '../client';

export class SbpService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /payments/qr/sbp/link */
  async getLink(data: SbpLinkRequest): Promise<{ PaymentLink: string }> {
    return this.client.post<{ PaymentLink: string }>(
      '/payments/qr/sbp/link',
      data as unknown as Record<string, unknown>,
    );
  }
}
