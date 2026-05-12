import type { EscrowInfoRequest, EscrowInfo } from '../types';
import type { CloudPaymentsClient } from '../client';

export class EscrowService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /Escrow/GetEscrowInfo */
  async getInfo(data: EscrowInfoRequest): Promise<EscrowInfo> {
    return this.client.post<EscrowInfo>(
      '/Escrow/GetEscrowInfo',
      data as unknown as Record<string, unknown>,
    );
  }
}
