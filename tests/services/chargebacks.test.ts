import { beforeEach, describe, expect, it, vi } from 'vitest';
import { CloudPaymentsClient } from '../../src/client';
import { ChargebacksService } from '../../src/services/chargebacks';

const model = [
  {
    ChargeBackId: 'cb-1',
    TransactionId: 1,
    TerminalUrl: 'tu',
    Amount: 1000,
    Currency: 'RUB',
    Type: 'Chargeback',
    Operation: 'Presentment',
    Card: '4***',
    Gateway: 'CloudPay',
    Date: new Date().toUTCString(),
  },
];

describe('ChargebacksService', () => {
  let cli: CloudPaymentsClient;
  let svc: ChargebacksService;
  let fn: any;

  beforeEach(() => {
    vi.restoreAllMocks();
    cli = new CloudPaymentsClient({ publicId: 'pk', apiKey: 'sk' });
    svc = new ChargebacksService(cli);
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
      json: async () => ({ Success: true, Model: model, Message: null }),
    });
  }

  it('list calls /chargebacks/list', async () => {
    ok();
    await svc.list({ From: '2024-01-01', To: '2024-12-31' });
    expect(fn.mock.calls[0][0]).toBe('https://api.cloudpayments.ru/chargebacks/list');
  });
});
