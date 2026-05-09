import { vi } from "vitest";
import { CloudPaymentsClient } from "../../src/client";

export interface MockResponse {
  ok: boolean;
  status: number;
  statusText: string;
  headers: Map<string, string>;
  json: () => Promise<Record<string, unknown>>;
}

export function mockFetch(
  data: Record<string, unknown> = { Success: true, Message: null, Model: null },
): ReturnType<typeof fetch> {
  return vi.fn().mockImplementation(async () => {
    return {
      ok: data.Success !== false,
      status: data.Success === false ? 500 : 200,
      statusText: "OK",
      headers: new Map(),
      json: async () => data as Record<string, unknown>,
    };
  });
}

export function mockFetchError(
  status = 400,
  message = "Mock error",
  code: number | null = null,
): ReturnType<typeof fetch> {
  return vi.fn().mockImplementation(async () => {
    return {
      ok: false,
      status,
      statusText: "Mock Error",
      headers: new Map(),
      json: async () => ({ Success: false, Message: message, ErrorCode: code }),
    };
  });
}

export function createMockClient(
  publicId = "test_api_123456",
  apiKey = "test_api_00000000000000000000002",
  mockFn = mockFetch(),
): CloudPaymentsClient {
  const originalFetch = globalThis.fetch;
  vi.stubGlobal("fetch", mockFn);

  const client = new CloudPaymentsClient({ publicId, apiKey });
  return client;
}

export function cleanupMocks(): void {
  vi.resetAllMocks();
  vi.restoreAllMocks();
}

export const _ = vi;
