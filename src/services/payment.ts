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
  GetPaymentIdRequest,
  PaymentIdModel,
  CheckRequest,
  PaymentResult,
} from '../types';
import type { CloudPaymentsClient, RequestOptions } from '../client';

export class PaymentService {
  constructor(private readonly client: CloudPaymentsClient) {}

  /** POST /payments/cards/charge */
  async chargeCard(data: ChargeRequest, options?: RequestOptions): Promise<PaymentModel> {
    return this.client.post<PaymentModel>('/payments/cards/charge', data, options);
  }

  /** POST /payments/cards/auth */
  async cardAuth(data: AuthRequest, options?: RequestOptions): Promise<PaymentModel> {
    return this.client.post<PaymentModel>('/payments/cards/auth', data, options);
  }

  /** POST /payments/cards/post3ds */
  async post3ds(data: Post3dsRequest, options?: RequestOptions): Promise<PaymentModel> {
    return this.client.post<PaymentModel>('/payments/cards/post3ds', data, options);
  }

  /** POST /payments/tokens/charge */
  async chargeToken(data: ChargeTokenRequest, options?: RequestOptions): Promise<PaymentModel> {
    return this.client.post<PaymentModel>('/payments/tokens/charge', data, options);
  }

  /** POST /payments/tokens/auth */
  async authToken(data: AuthTokenRequest, options?: RequestOptions): Promise<PaymentModel> {
    return this.client.post<PaymentModel>('/payments/tokens/auth', data, options);
  }

  /** POST /payments/confirm */
  async confirm(data: ConfirmRequest, options?: RequestOptions): Promise<PaymentModel> {
    return this.client.post<PaymentModel>('/payments/confirm', data, options);
  }

  /** POST /payments/void */
  async voidAuth(data: VoidAuthRequest, options?: RequestOptions): Promise<PaymentModel> {
    return this.client.post<PaymentModel>('/payments/void', data, options);
  }

  /** POST /payments/refund */
  async refund(data: RefundRequest, options?: RequestOptions): Promise<PaymentResult<RefundModel>> {
    return this.client.post<PaymentResult<RefundModel>>('/payments/refund', data, options);
  }

  /** POST /payments/get */
  async getTransaction(
    data: GetTransactionRequest,
    options?: RequestOptions,
  ): Promise<PaymentModel> {
    return this.client.post<PaymentModel>('/payments/get', data, options);
  }

  /** POST /payments/find */
  async findPayment(data: FindPaymentRequest, options?: RequestOptions): Promise<PaymentModel> {
    return this.client.post<PaymentModel>('/payments/find', data, options);
  }

  /** POST /payments/list */
  async listTransactions(
    data: ListTransactionsRequest,
    options?: RequestOptions,
  ): Promise<PaymentModel[]> {
    return this.client.post<PaymentModel[]>('/payments/list', data, options);
  }

  /** POST /v2/payments/list */
  async listTransactionsV2(
    data: ListTransactionsV2Request,
    options?: RequestOptions,
  ): Promise<PaymentModel[]> {
    return this.client.post<PaymentModel[]>('/v2/payments/list', data, options);
  }

  /** POST /payments/getpaymentid */
  async getPaymentId(data: GetPaymentIdRequest, options?: RequestOptions): Promise<PaymentIdModel> {
    return this.client.post<PaymentIdModel>('/payments/getpaymentid', data, options);
  }

  /** POST /payments/check */
  async check(data: CheckRequest, options?: RequestOptions): Promise<unknown> {
    return this.client.post<unknown>('/payments/check', data, options);
  }
}
