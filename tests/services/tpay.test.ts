import { beforeEach, describe, expect, it, vi } from "vitest";
import { CloudPaymentsClient } from "../../src/client";
import { TPayService } from "../../src/services/tpay";

describe("TPayService", () => {
  let cli: CloudPaymentsClient;
  let svc: TPayService;
  let fn: any;

  beforeEach(() => {
    vi.restoreAllMocks();
    cli = new CloudPaymentsClient({ publicId: "pk", apiKey: "sk" });
    svc = new TPayService(cli);
    fn = vi.fn();
    globalThis.fetch = fn;
   });
  afterEach(() => { vi.restoreAllMocks(); });

  function ok() {
    fn.mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Map(),
      json: async () => ({
        Success: true, Model: { PaymentLink: "https://tpay.link" },
        Message: null,
         }),
       });
     }

  it("getLink calls /payments/qr/tinkoffpay/link", async () => {
    ok();
    await svc.getLink({
      InvoiceId: "inv-1",
      Amount: 1000,
      Currency: "RUB",
      Description: "test",
       });
    expect(fn.mock.calls[0][0])
       .toBe("https://api.cloudpayments.ru/payments/qr/tinkoffpay/link");
   });
});
