import type {
  CreateRecurrentRequest,
  GetSubscriptionRequest,
  SearchSubscriptionsRequest,
  UpdateSubscriptionRequest,
  SubscriptionModel,
} from '../types';
import type { CloudPaymentsClient } from '../client';

export class SubscriptionsService {
  constructor(private client: CloudPaymentsClient) {}

  /** POST /subscriptions/create */
  async create(data: CreateRecurrentRequest): Promise<SubscriptionModel> {
    return this.client.post<SubscriptionModel>(
      '/subscriptions/create',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /subscriptions/get */
  async get(data: GetSubscriptionRequest): Promise<SubscriptionModel> {
    return this.client.post<SubscriptionModel>(
      '/subscriptions/get',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /subscriptions/find */
  async search(data: SearchSubscriptionsRequest): Promise<SubscriptionModel[]> {
    return this.client.post<SubscriptionModel[]>(
      '/subscriptions/find',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /subscriptions/update */
  async update(data: UpdateSubscriptionRequest): Promise<SubscriptionModel> {
    return this.client.post<SubscriptionModel>(
      '/subscriptions/update',
      data as unknown as Record<string, unknown>,
    );
  }

  /** POST /subscriptions/cancel */
  async cancel(data: { SubscriptionId: string }): Promise<string | null> {
    return this.client.post<string | null>(
      '/subscriptions/cancel',
      data as unknown as Record<string, unknown>,
    );
  }
}
