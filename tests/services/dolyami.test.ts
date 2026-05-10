import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CloudPaymentsClient } from '../../src/client';
import { DolyamiService } from '../../src/services/dolyami';

describe('DolyamiService', () => {
  let cli: CloudPaymentsClient;
  let svc: DolyamiService;
  let fn: any;

  beforeEach(() => {
    vi.restoreAllMocks();
    cli = new CloudPaymentsClient({ publicId: 'pk', apiKey: 'sk' });
    svc = new DolyamiService(cli);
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
        Model: { PaymentLink: 'https://dolyami.link' },
        Message: null,
      }),
    });
  }

  it('pay calls /payments/altpay/pay', async () => {
    ok();
    await svc.pay({
      publicTerminalId: 'pk',
      externalId: 'ext-1',
      amount: 1000,
      currency: 'RUB',
      items: [{ id: 'i1', name: 'Item', count: 1, price: 1000 }],
    });
    expect(fn.mock.calls[0][0]).toBe('https://api.cloudpayments.ru/payments/altpay/pay');
  });
});
