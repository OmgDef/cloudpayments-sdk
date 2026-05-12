import type { NotificationSettings, UpdateNotificationRequest } from '../types';
import type { CloudPaymentsClient, RequestOptions } from '../client';

export class NotificationsService {
  constructor(private readonly client: CloudPaymentsClient) {}

  async get(type: string, options?: RequestOptions): Promise<NotificationSettings> {
    return this.client.post<NotificationSettings>(`/site/notifications/${type}/get`, {}, options);
  }

  async update(
    type: string,
    data: UpdateNotificationRequest,
    options?: RequestOptions,
  ): Promise<null> {
    return this.client.post<null>(`/site/notifications/${type}/update`, data, options);
  }
}
