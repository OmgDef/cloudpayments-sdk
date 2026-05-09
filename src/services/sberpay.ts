import type {
  SberPayLinkRequest,
  LinkResult,
} from "../types";
import type { CloudPaymentsClient } from "../client";

export class SberPayService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /payments/qr/sberpay/link */
  async getLink(data: SberPayLinkRequest): Promise<LinkResult> {
    return this.client.post<{ PaymentLink: string }>(
      "/payments/qr/sberpay/link",
      data,
    );
  }
}
