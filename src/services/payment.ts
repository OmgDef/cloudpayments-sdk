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
import type { CloudPaymentsClient } from '../client';

export class PaymentService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /payments/cards/charge */
  async chargeCard(data: ChargeRequest): Promise<PaymentModel> {
    return this.client.post<PaymentModel>(
      '/payments/cards/charge',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /payments/cards/auth */
  async cardAuth(data: AuthRequest): Promise<PaymentModel> {
    return this.client.post<PaymentModel>(
      '/payments/cards/auth',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /payments/cards/post3ds */
  async post3ds(data: Post3dsRequest): Promise<PaymentModel> {
    return this.client.post<PaymentModel>(
      '/payments/cards/post3ds',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /payments/tokens/charge */
  async chargeToken(data: ChargeTokenRequest): Promise<PaymentModel> {
    return this.client.post<PaymentModel>(
      '/payments/tokens/charge',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /payments/tokens/auth */
  async authToken(data: AuthTokenRequest): Promise<PaymentModel> {
    return this.client.post<PaymentModel>(
      '/payments/tokens/auth',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /payments/confirm */
  async confirm(data: ConfirmRequest): Promise<PaymentModel> {
    return this.client.post<PaymentModel>(
      '/payments/confirm',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /payments/void */
  async voidAuth(data: VoidAuthRequest): Promise<PaymentModel> {
    return this.client.post<PaymentModel>(
      '/payments/void',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /payments/refund */
  async refund(data: RefundRequest): Promise<PaymentResult<RefundModel>> {
    return this.client.post<PaymentResult<RefundModel>>(
      '/payments/refund',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /Payments/get */
  async getTransaction(data: GetTransactionRequest): Promise<PaymentModel> {
    return this.client.post<PaymentModel>(
      '/payments/get',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /Payments/find */
  async findPayment(data: FindPaymentRequest): Promise<PaymentModel> {
    return this.client.post<PaymentModel>(
      '/payments/find',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /payments/list */
  async listTransactions(data: ListTransactionsRequest): Promise<PaymentModel[]> {
    return this.client.post<PaymentModel[]>(
      '/payments/list',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /v2/payments/list */
  async listTransactionsV2(data: ListTransactionsV2Request): Promise<PaymentModel[]> {
    return this.client.post<PaymentModel[]>(
      '/v2/payments/list',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /payments/getpaymentid */
  async getPaymentId(data: GetPaymentIdRequest): Promise<PaymentIdModel> {
    return this.client.post<PaymentIdModel>(
      '/payments/getpaymentid',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /payments/check */
  async check(data: CheckRequest): Promise<unknown> {
    return this.client.post<unknown>('/payments/check', data as unknown as Record<string, unknown>);
  }
}
