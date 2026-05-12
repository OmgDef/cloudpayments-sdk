import type {
  CreateRecurrentRequest,
  GetSubscriptionRequest,
  SearchSubscriptionsRequest,
  UpdateSubscriptionRequest,
  SubscriptionModel,
} from '../types';
import type { CloudPaymentsClient, RequestOptions } from '../client';

export class SubscriptionsService {
  constructor(private readonly client: CloudPaymentsClient) {}

  /** POST /subscriptions/create */
  async create(data: CreateRecurrentRequest, options?: RequestOptions): Promise<SubscriptionModel> {
    return this.client.post<SubscriptionModel>('/subscriptions/create', data, options);
  }

  /** POST /subscriptions/get */
  async get(data: GetSubscriptionRequest, options?: RequestOptions): Promise<SubscriptionModel> {
    return this.client.post<SubscriptionModel>('/subscriptions/get', data, options);
  }

  /** POST /subscriptions/find */
  async search(
    data: SearchSubscriptionsRequest,
    options?: RequestOptions,
  ): Promise<SubscriptionModel[]> {
    return this.client.post<SubscriptionModel[]>('/subscriptions/find', data, options);
  }

  /** POST /subscriptions/update */
  async update(
    data: UpdateSubscriptionRequest,
    options?: RequestOptions,
  ): Promise<SubscriptionModel> {
    return this.client.post<SubscriptionModel>('/subscriptions/update', data, options);
  }

  /** POST /subscriptions/cancel */
  async cancel(data: { SubscriptionId: string }, options?: RequestOptions): Promise<string | null> {
    return this.client.post<string | null>('/subscriptions/cancel', data, options);
  }
}
