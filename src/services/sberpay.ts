import type { SberPayLinkRequest, LinkResult, QrResult } from '../types';
import type { CloudPaymentsClient, RequestOptions } from '../client';

export class SberPayService {
  constructor(private readonly client: CloudPaymentsClient) {}

  /** POST /payments/qr/sberpay/link */
  async getLink(data: SberPayLinkRequest, options?: RequestOptions): Promise<LinkResult> {
    return this.client.post<LinkResult>('/payments/qr/sberpay/link', data, options);
  }

  /** POST /payments/qr/sberpay/image */
  async getQR(data: SberPayLinkRequest, options?: RequestOptions): Promise<QrResult> {
    return this.client.post<QrResult>('/payments/qr/sberpay/image', data, options);
  }
}
