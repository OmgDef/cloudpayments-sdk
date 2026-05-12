import type { NotificationSettings, UpdateNotificationRequest } from '../types';
import type { CloudPaymentsClient } from '../client';

export class NotificationsService {
  constructor(private client: CloudPaymentsClient) {}

  private get endpoint(): string {
    return '/site/notifications';
  }

  async get(type: string): Promise<NotificationSettings> {
    return this.client.post<NotificationSettings>(
      `${this.endpoint}/${type}/get`,
      {} as unknown as Record<string, unknown>,
    );
  }

  async update(type: string, data: UpdateNotificationRequest): Promise<null> {
    return this.client.post<null>(
      `${this.endpoint}/${type}/update`,
      data as unknown as Record<string, unknown>,
    );
  }
}
