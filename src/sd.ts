import { CloudPaymentsClient } from "./client";
import type { ClientConfig } from "./types";
import { PaymentService } from "./services/payment";
import { SubscriptionsService } from "./services/subscriptions";
import { OrdersService } from "./services/orders";
import { NotificationsService } from "./services/notifications";
import { TPayService } from "./services/tpay";
import { SbpService } from "./services/sbp";
import { SberPayService } from "./services/sberpay";
import { DolyamiService } from "./services/dolyami";
import { ChargebacksService } from "./services/chargebacks";
import { EscrowService } from "./services/escrow";
import type { PaymentModel, RefundModel, SubscriptionModel, TestModel } from "./types";

export class CloudPayments {
   private test: {
      Version: string;
      Time: string;
      Timezone: string;
   };

  private readonly _client: CloudPaymentsClient;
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

  constructor(config: ClientConfig) {
    if (!config.publicId) {
      throw new Error("publicId is required");
    }
    if (!config.apiKey) {
      throw new Error("apiKey is required");
    }

    this._client = new CloudPaymentsClient(config);
    this.payments = new PaymentService(this._client);
    this.subscriptions = new SubscriptionsService(this._client);
    this.orders = new OrdersService(this._client);
    this.notifications = new NotificationsService(this._client);
    this.tpay = new TPayService(this._client);
    this.sbp = new SbpService(this._client);
    this.sberpay = new SberPayService(this._client);
    this.dolyami = new DolyamiService(this._client);
    this.chargebacks = new ChargebacksService(this._client);
    this.escrow = new EscrowService(this._client);
  }
}
