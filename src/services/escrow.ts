import type { EscrowInfoRequest, EscrowInfo } from '../types';
import type { CloudPaymentsClient, RequestOptions } from '../client';

export class EscrowService {
  constructor(private readonly client: CloudPaymentsClient) {}

  /** POST /Escrow/GetEscrowInfo */
  async getInfo(data: EscrowInfoRequest, options?: RequestOptions): Promise<EscrowInfo> {
    return this.client.post<EscrowInfo>('/Escrow/GetEscrowInfo', data, options);
  }
}
