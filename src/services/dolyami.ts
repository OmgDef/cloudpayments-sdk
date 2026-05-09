import type {
  DolyamiPayRequest,
  LinkResult,
} from "../types";
import type { CloudPaymentsClient } from "../client";

export class DolyamiService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /payments/altpay/pay */
  async pay(data: DolyamiPayRequest): Promise<LinkResult> {
    return this.client.post<{ PaymentLink: string }>(
      "/payments/altpay/pay",
      data,
    );
  }
}
