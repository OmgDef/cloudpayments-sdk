import { beforeEach, afterEach, describe, expect, it, vi } from 'vitest';
import { CloudPaymentsClient } from '../src/client';

describe('CloudPaymentsClient.post', () => {
  let cli: CloudPaymentsClient;
  let fetchMock: any;
  const origFetch: any = globalThis.fetch;

  beforeEach(() => {
    vi.restoreAllMocks();
    fetchMock = vi.fn();
    globalThis.fetch = fetchMock;
    cli = new CloudPaymentsClient({
      publicId: 'pk_test',
      apiKey: 'sk_test',
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    globalThis.fetch = origFetch;
  });

  function ok(model: any) {
    fetchMock.mockReturnValue(
      Promise.resolve({
        ok: true,
        status: 200,
        headers: new Map(),
        json: async () => ({ Success: true, Message: null, Model: model }),
      }),
    );
  }

  function fail(message: string, code: number) {
    fetchMock.mockReturnValue(
      Promise.resolve({
        ok: false,
        status: 400,
        headers: new Map(),
        json: async () => ({ Success: false, Message: message, ErrorCode: code, Model: null }),
      }),
    );
  }

  it('should return Model on success', async () => {
    ok({ TransactionId: 1, Amount: 100 });
    const result = await cli.post('/test', {});
    expect(result.TransactionId).toBe(1);
    expect(result.Amount).toBe(100);
  });

  it('should throw on non-ok response', async () => {
    fail('Amount invalid', 5003);
    try {
      await cli.post('/test', {});
    } catch (e: any) {
      expect(e.message).toBe('Amount invalid');
    }
  });
});
