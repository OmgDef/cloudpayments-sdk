import { beforeEach, describe, expect, it, vi } from "vitest";
import { CloudPaymentsClient } from "../../src/client";
import { OrdersService } from "../../src/services/orders";

describe("OrdersService", () => {
  let cli: CloudPaymentsClient;
  let svc: OrdersService;
  let fn: any;

  beforeEach(() => {
    vi.restoreAllMocks();
    cli = new CloudPaymentsClient({ publicId: "pk", apiKey: "sk" });
    svc = new OrdersService(cli);
    fn = vi.fn();
    globalThis.fetch = fn;
   });

  afterEach(() => { vi.restoreAllMocks(); });

  function ok() {
    fn.mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Map(),
      json: async () => ({ Success: true, Model: null, Message: null }),
       });
     }

  it("createInvoice calls /orders/create", async () => {
    ok();
    await svc.createInvoice({
      PublicTerminalId: "pk",
      Amount: 1000,
      Currency: "RUB",
      ExternalId: "ext-1",
       });
    expect(fn.mock.calls[0][0])
       .toBe("https://api.cloudpayments.ru/orders/create");
   });
});
