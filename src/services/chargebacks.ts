import type { Chargeback, ChargebacksRequest, ListResult } from '../types';
import type { CloudPaymentsClient } from '../client';

export class ChargebacksService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /chargebacks/list */
  async list(data: ChargebacksRequest): Promise<Chargeback[]> {
    return this.client.post<Chargeback[]>(
      '/chargebacks/list',
      data as unknown as Record<string, unknown>,
    );
  }
}
