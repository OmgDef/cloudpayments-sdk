import type { Chargeback, ChargebacksRequest, ListResult } from '../types';
import type { CloudPaymentsClient, RequestOptions } from '../client';

export class ChargebacksService {
  constructor(private readonly client: CloudPaymentsClient) {}

  /** POST /chargebacks/list */
  async list(
    data: ChargebacksRequest,
    options?: RequestOptions,
  ): Promise<ListResult<Chargeback[]>> {
    return this.client.post<ListResult<Chargeback[]>>('/chargebacks/list', data, options);
  }
}
