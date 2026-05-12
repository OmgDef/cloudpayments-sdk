import type { ClientConfig, TestResult } from './types';
import { CloudPaymentsClient } from './client';
import { PaymentService } from './services/payment';
import { SubscriptionsService } from './services/subscriptions';
import { OrdersService } from './services/orders';
import { NotificationsService } from './services/notifications';
import { TPayService } from './services/tpay';
import { SbpService } from './services/sbp';
import { SberPayService } from './services/sberpay';
import { DolyamiService } from './services/dolyami';
import { ChargebacksService } from './services/chargebacks';
import { EscrowService } from './services/escrow';

export class CloudPayments {
  public readonly payments: PaymentService;
  public readonly subscriptions: SubscriptionsService;
  public readonly orders: OrdersService;
  public readonly notifications: NotificationsService;
  public readonly tpay: TPayService;
  public readonly sbp: SbpService;
  public readonly sberpay: SberPayService;
  public readonly dolyami: DolyamiService;
  public readonly chargebacks: ChargebacksService;
  public readonly escrow: EscrowService;

  #client: CloudPaymentsClient;

  constructor(config: ClientConfig) {
    this.#client = new CloudPaymentsClient(config);
    this.payments = new PaymentService(this.#client);
    this.subscriptions = new SubscriptionsService(this.#client);
    this.orders = new OrdersService(this.#client);
    this.notifications = new NotificationsService(this.#client);
    this.tpay = new TPayService(this.#client);
    this.sbp = new SbpService(this.#client);
    this.sberpay = new SberPayService(this.#client);
    this.dolyami = new DolyamiService(this.#client);
    this.chargebacks = new ChargebacksService(this.#client);
    this.escrow = new EscrowService(this.#client);
  }

  /** Test endpoint - returns API version and server time */
  async test(): Promise<TestResult> {
    return this.#client.post<TestResult>('/test', {});
  }
}
