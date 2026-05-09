import type {
  ChargeRequest,
  AuthRequest,
  Post3dsRequest,
  ChargeTokenRequest,
  AuthTokenRequest,
  ConfirmRequest,
  VoidAuthRequest,
  RefundRequest,
  GetTransactionRequest,
  FindPaymentRequest,
  ListTransactionsRequest,
  ListTransactionsV2Request,
  PaymentModel,
  RefundModel,
  PaymentIdModel,
  CheckRequest,
  GetPaymentIdRequest,
  PaymentResult,
} from "../types";
import type { CloudPaymentsClient } from "../client";

export class PaymentService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /payments/cards/charge */
  async chargeCard(
    data: ChargeRequest,
  ): Promise<PaymentResult<PaymentModel>> {
    return this.client.post<PaymentModel>(
      "/payments/cards/charge",
      data,
    );
  }

  /** POST /payments/cards/auth */
  async cardAuth(data: AuthRequest): Promise<PaymentResult<PaymentModel>> {
    return this.client.post<PaymentModel>("/payments/cards/auth", data);
  }

  /** POST /payments/cards/post3ds */
  async post3ds(data: Post3dsRequest): Promise<PaymentResult<PaymentModel>> {
    return this.client.post<PaymentModel>(
      "/payments/cards/post3ds",
      data,
    );
  }

  /** POST /payments/tokens/charge */
  async chargeToken(
    data: ChargeTokenRequest,
  ): Promise<PaymentResult<PaymentModel>> {
    return this.client.post<PaymentModel>(
      "/payments/tokens/charge",
      data,
    );
  }

  /** POST /payments/tokens/auth */
  async authToken(
    data: AuthTokenRequest,
  ): Promise<PaymentResult<PaymentModel>> {
    return this.client.post<PaymentModel>("/payments/tokens/auth", data);
  }

  /** POST /payments/confirm */
  async confirm(data: ConfirmRequest): Promise<PaymentResult<PaymentModel>> {
    return this.client.post<PaymentModel>("/payments/confirm", data);
  }

  /** POST /payments/void */
  async voidAuth(data: VoidAuthRequest): Promise<PaymentResult<PaymentModel>> {
    return this.client.post<PaymentModel>("/payments/void", data);
  }

  /** POST /payments/refund */
  async refund(data: RefundRequest): Promise<PaymentResult<RefundModel>> {
    return this.client.post<RefundModel>("/payments/refund", data);
  }

  /** POST /Payments/get */
  async getTransaction(data: GetTransactionRequest): Promise<PaymentResult<PaymentModel>> {
    return this.client.post<PaymentModel>("/payments/get", data);
  }

  /** POST /Payments/find */
  async findPayment(data: FindPaymentRequest): Promise<PaymentResult<PaymentModel>> {
    return this.client.post<PaymentModel>("/payments/find", data);
  }

  /** POST /payments/list */
  async listTransactions(data: ListTransactionsRequest): Promise<PaymentResult<PaymentModel[]>> {
    return this.client.post<PaymentModel[]>(
      "/payments/list",
      data,
    );
  }

  /** POST /v2/payments/list */
  async listTransactionsV2(
    data: ListTransactionsV2Request,
  ): Promise<PaymentResult<PaymentModel[]>> {
    return this.client.post<PaymentModel[]>("/v2/payments/list", data);
  }

  /** POST /payments/getpaymentid */
  async getPaymentId(data: GetPaymentIdRequest): Promise<PaymentResult<PaymentIdModel>> {
    return this.client.post<PaymentIdModel>(
      "/payments/getpaymentid",
      data,
    );
  }

  /** POST /payments/check */
  async check(data: CheckRequest): Promise<PaymentResult<unknown>> {
    return this.client.post<unknown>("/payments/check", data);
  }
}
