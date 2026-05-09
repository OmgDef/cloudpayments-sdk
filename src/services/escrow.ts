import type {
  EscrowInfoRequest,
  EscrowInfo,
  PaymentResult,
} from "../types";
import type { CloudPaymentsClient } from "../client";

export class EscrowService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /Escrow/GetEscrowInfo */
  async getInfo(
    data: EscrowInfoRequest,
  ): Promise<PaymentResult<EscrowInfo>> {
    return this.client.post<EscrowInfo>("/Escrow/GetEscrowInfo", data);
  }
}
