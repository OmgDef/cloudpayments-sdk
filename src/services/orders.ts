import type {
  CreateInvoiceRequest,
  PaymentResult,
} from "../types";
import type { CloudPaymentsClient } from "../client";

export class OrdersService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /orders/create */
  async createInvoice(
    data: CreateInvoiceRequest,
  ): Promise<PaymentResult<null>> {
    return this.client.post<null>("/orders/create", data);
  }
}
