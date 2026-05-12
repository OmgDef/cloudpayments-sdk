import type { DolyamiPayRequest, LinkResult } from '../types';
import type { CloudPaymentsClient, RequestOptions } from '../client';

export class DolyamiService {
  constructor(private readonly client: CloudPaymentsClient) {}

  /** POST /payments/altpay/pay */
  async pay(data: DolyamiPayRequest, options?: RequestOptions): Promise<LinkResult> {
    return this.client.post<LinkResult>('/payments/altpay/pay', data, options);
  }
}
