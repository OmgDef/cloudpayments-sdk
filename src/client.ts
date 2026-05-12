import type { ClientConfig, Logger } from './types';

/** Serialize a value to a JSON-safe request body, stripping undefined fields */
export function serializeBody(obj: unknown): Record<string, unknown> {
  return JSON.parse(JSON.stringify(obj));
}

export interface RequestOptions {
  idempotencyKey?: string;
  timeout?: number;
}

export class CloudPaymentsError extends Error {
  public readonly code: number | null;

  constructor(message: string, code: number | null = null) {
    super(message);
    this.name = 'CloudPaymentsError';
    this.code = code;
    Object.setPrototypeOf(this, CloudPaymentsError.prototype);
  }
}

export class CloudPaymentsClient {
  readonly publicId: string;
  readonly apiKey: string;
  public baseUrl: string;
  readonly terminalKey?: string;
  readonly timeout: number;
  readonly logger?: Logger;

  #authToken: string;

  constructor(config: ClientConfig) {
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
    this.logger = config.logger;
    this.#authToken = Buffer.from(`${config.publicId}:${config.apiKey}`).toString('base64');
  }

  getAuthorizationHeader(): string {
    return `Basic ${this.#authToken}`;
  }

  async post<TResponse, TBody = object>(
    endpoint: string,
    body: TBody,
    options?: RequestOptions,
  ): Promise<TResponse> {
    const url = `${this.baseUrl}${endpoint}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Authorization: this.getAuthorizationHeader(),
    };

    if (options?.idempotencyKey) {
      headers['Idempotency-Key'] = options.idempotencyKey;
    }

    return this.#request<TResponse>(
      url,
      'POST',
      JSON.stringify(serializeBody(body)),
      headers,
      options,
    );
  }

  async get<TResponse>(
    endpoint: string,
    params?: Record<string, string>,
    options?: RequestOptions,
  ): Promise<TResponse> {
    const query = params ? new URLSearchParams(params).toString() : '';
    const url = `${this.baseUrl}${endpoint}${query ? `?${query}` : ''}`;
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      Authorization: this.getAuthorizationHeader(),
    };

    return this.#request<TResponse>(url, 'GET', undefined, headers, options);
  }

  async #request<TResponse>(
    url: string,
    method: 'POST' | 'GET',
    body: string | undefined,
    headers: Record<string, string>,
    options?: RequestOptions,
  ): Promise<TResponse> {
    this.logger?.request(method, url, headers, body);

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), options?.timeout ?? this.timeout);
    const start = performance.now();

    try {
      const response = await fetch(url, {
        method,
        headers,
        body: body ?? undefined,
        signal: controller.signal,
      });
      clearTimeout(timeoutId);
      const duration = performance.now() - start;
      this.logger?.response(method, url, response.status, duration);
      return await this.parseResponse<TResponse>(response);
    } catch (error: unknown) {
      clearTimeout(timeoutId);
      const duration = performance.now() - start;
      const errMsg = error instanceof Error ? error.message : String(error);
      this.logger?.error(method, url, errMsg);
      throw error;
    }
  }

  async parseResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      let body: Record<string, unknown> | null = null;
      try {
        body = (await response.json()) as Record<string, unknown>;
      } catch {
        body = null;
      }
      throw new CloudPaymentsError(
        (body?.Message ?? `HTTP ${response.status}`) as string,
        (body?.ErrorCode ?? null) as number | null,
      );
    }

    let raw: unknown;
    try {
      raw = await response.json();
    } catch {
      throw new CloudPaymentsError('Invalid JSON response', null);
    }

    if (raw && typeof raw === 'object') {
      const obj = raw as Record<string, unknown>;
      if (obj.Success === false) {
        throw new CloudPaymentsError(
          typeof obj.Message === 'string' ? obj.Message : 'Request failed',
          typeof obj.ErrorCode === 'number' ? obj.ErrorCode : null,
        );
      }
      return (obj.Model ?? raw) as T;
    }

    return raw as T;
  }
}
