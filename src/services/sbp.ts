import type { SbpLinkRequest, SbpPayRequest, LinkResult, QrResult } from '../types';
import type { CloudPaymentsClient, RequestOptions } from '../client';

export class SbpService {
  constructor(private readonly client: CloudPaymentsClient) {}

  /** POST /payments/qr/sbp/link */
  async getLink(data: SbpLinkRequest, options?: RequestOptions): Promise<LinkResult> {
    return this.client.post<LinkResult>('/payments/qr/sbp/link', data, options);
  }

  /** POST /payments/qr/sbp/image */
  async getQR(data: SbpLinkRequest, options?: RequestOptions): Promise<QrResult> {
    return this.client.post<QrResult>('/payments/qr/sbp/image', data, options);
  }

  /** POST /payments/qr/sbp/pay */
  async pay(data: SbpPayRequest, options?: RequestOptions): Promise<LinkResult> {
    return this.client.post<LinkResult>('/payments/qr/sbp/pay', data, options);
  }
}
