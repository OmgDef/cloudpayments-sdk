import type {
  NotificationSettings,
  UpdateNotificationRequest,
  PaymentResult,
} from "../types";
import type { CloudPaymentsClient } from "../client";
import { HttpMethod } from "../constants";

export class NotificationsService {
  constructor(private client: CloudPaymentsClient) {}

  private get endpoint(): string {
    return "/site/notifications";
  }

  async get(type: string): Promise<PaymentResult<NotificationSettings>> {
    return this.client.post<NotificationSettings>(
      `${this.endpoint}/${type}/get`,
      {},
    );
  }

  async update(type: string, data: UpdateNotificationRequest): Promise<PaymentResult<null>> {
    return this.client.post<null>(
      `${this.endpoint}/${type}/update`,
      data,
    );
  }
}
