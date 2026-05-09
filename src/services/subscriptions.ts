import type {
  CreateRecurrentRequest,
  GetSubscriptionRequest,
  SearchSubscriptionsRequest,
  UpdateSubscriptionRequest,
  SubscriptionModel,
  PaymentResult,
  ListResult,
} from "../types";
import type { CloudPaymentsClient } from "../client";

export class SubscriptionsService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /subscriptions/create */
  async create(data: CreateRecurrentRequest): Promise<PaymentResult<SubscriptionModel>> {
    return this.client.post<SubscriptionModel>(
      "/subscriptions/create",
      data,
    );
  }

  /** POST /subscriptions/get */
  async get(data: GetSubscriptionRequest): Promise<PaymentResult<SubscriptionModel>> {
    return this.client.post<SubscriptionModel>(
      "/subscriptions/get",
      data,
    );
  }

  /** POST /subscriptions/find */
  async search(
    data: SearchSubscriptionsRequest,
  ): Promise<ListResult<SubscriptionModel[]>> {
    return this.client.post<SubscriptionModel[]>("/subscriptions/find", data);
  }

  /** POST /subscriptions/update */
  async update(
    data: UpdateSubscriptionRequest,
  ): Promise<PaymentResult<SubscriptionModel>> {
    return this.client.post<SubscriptionModel>(
      "/subscriptions/update",
      data,
    );
  }

  /** POST /subscriptions/cancel */
  async cancel(data: { SubscriptionId: string }): Promise<PaymentResult<null | string>> {
    return this.client.post<null | string>("/subscriptions/cancel", data);
  }
}
