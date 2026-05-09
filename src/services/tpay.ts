import type {
  TPayLinkRequest,
  LinkResult,
} from "../types";
import type { CloudPaymentsClient } from "../client";

export class TPayService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /payments/qr/tinkoffpay/link */
  async getLink(data: TPayLinkRequest): Promise<LinkResult> {
    return this.client.post<{ PaymentLink: string }>(
      "/payments/qr/tinkoffpay/link",
      data,
    );
  }
}
