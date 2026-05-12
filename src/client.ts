export interface RequestOptions {
  idempotencyKey?: string;
}

export class CloudPaymentsError extends Error {
  constructor(
    readonly message: string,
    readonly code: number | null = null,
  ) {
    super(message);
    this.name = 'CloudPaymentsError';
  }
}

export class CloudPaymentsClient {
  readonly publicId: string;
  readonly apiKey: string;
  baseUrl: string;
  readonly terminalKey?: string;
  readonly timeout: number;

  private _authToken: string;

  constructor(config: {
    publicId: string;
    apiKey: string;
    baseUrl?: string;
    terminalKey?: string;
    timeout?: number;
  }) {
    if (!config.publicId) {
      throw new CloudPaymentsError('publicId is required', -1);
    }
    if (!config.apiKey) {
      throw new CloudPaymentsError('apiKey is required', -1);
    }

    this.publicId = config.publicId;
    this.apiKey = config.apiKey;
    this.terminalKey = config.terminalKey;
    this.timeout = config.timeout ?? 30000;
    this.baseUrl = config.baseUrl ?? 'https://api.cloudpayments.ru';
    this._authToken = Buffer.from(`${this.publicId}:${this.apiKey}`).toString('base64');
  }

  getAuthorizationHeader(): string {
    return `Basic ${this._authToken}`;
  }

  async post<T>(endpoint: string, data: Record<string, unknown>): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    const body = JSON.stringify(data);
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Authorization: this.getAuthorizationHeader(),
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        method: 'POST',
        headers,
        body,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);

      if (!response.ok) {
        const json = (await response.json().catch((): null => null)) ?? null;
        throw new CloudPaymentsError(
          json?.Message ?? `HTTP ${response.status}`,
          json?.ErrorCode ?? null,
        );
      }

      const json = await response.json();
      if (!json.Success) {
        throw new CloudPaymentsError(json.Message ?? 'Request failed', json.ErrorCode ?? null);
      }
      return json.Model ?? json;
    } catch (error: unknown) {
      clearTimeout(timeoutId);
      throw error;
    }
  }

  async get<T>(endpoint: string, params: Record<string, string>): Promise<T> {
    const query = new URLSearchParams(params).toString();
    const url = `${this.baseUrl}${endpoint}${query ? `?${query}` : ''}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Authorization: this.getAuthorizationHeader(),
    };

    const response = await fetch(url, {
      method: 'GET',
      headers,
    });

    if (!response.ok) {
      const json = (await response.json().catch((): null => null)) ?? null;
      throw new CloudPaymentsError(
        json?.Message ?? `HTTP ${response.status}`,
        json?.ErrorCode ?? null,
      );
    }

    const json = await response.json();
    if (!json.Success) {
      throw new CloudPaymentsError(json.Message ?? 'Request failed', json.ErrorCode ?? null);
    }
    return json.Model ?? json;
  }
}
