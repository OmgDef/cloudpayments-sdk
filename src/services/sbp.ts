import type {
  SbpLinkRequest,
  LinkResult,
} from "../types";
import type { CloudPaymentsClient } from "../client";

export class SbpService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /payments/qr/sbp/link */
  async getLink(data: SbpLinkRequest): Promise<LinkResult> {
    return this.client.post<{ PaymentLink: string }>(
      "/payments/qr/sbp/link",
      data,
    );
  }
}
