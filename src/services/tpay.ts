import type { TPayLinkRequest, TPayQrRequest, LinkResult, QrResult } from '../types';
import type { CloudPaymentsClient, RequestOptions } from '../client';

export class TPayService {
  constructor(private readonly client: CloudPaymentsClient) {}

  /** POST /payments/qr/tinkoffpay/link */
  async getLink(data: TPayLinkRequest, options?: RequestOptions): Promise<LinkResult> {
    return this.client.post<LinkResult>('/payments/qr/tinkoffpay/link', data, options);
  }

  /** POST /payments/qr/tinkoffpay/image */
  async getQR(data: TPayQrRequest, options?: RequestOptions): Promise<QrResult> {
    return this.client.post<QrResult>('/payments/qr/tinkoffpay/image', data, options);
  }
}
