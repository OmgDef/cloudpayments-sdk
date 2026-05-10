import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CloudPaymentsClient } from '../../src/client';
import { SbpService } from '../../src/services/sbp';

describe('SbpService', () => {
  let cli: CloudPaymentsClient;
  let svc: SbpService;
  let fn: any;

  beforeEach(() => {
    vi.restoreAllMocks();
    cli = new CloudPaymentsClient({ publicId: 'pk', apiKey: 'sk' });
    svc = new SbpService(cli);
    fn = vi.fn();
    globalThis.fetch = fn;
  });
  afterEach(() => {
    vi.restoreAllMocks();
  });

  function ok() {
    fn.mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Map(),
      json: async () => ({
        Success: true,
        Model: { PaymentLink: 'https://sbp.link' },
        Message: null,
      }),
    });
  }

  it('getLink calls /payments/qr/sbp/link', async () => {
    ok();
    await svc.getLink({
      Amount: 1000,
      Currency: 'RUB',
      ExternalId: 'ext-1',
    });
    expect(fn.mock.calls[0][0]).toBe('https://api.cloudpayments.ru/payments/qr/sbp/link');
  });
});
