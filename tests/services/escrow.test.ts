import { beforeEach, describe, expect, it, vi } from "vitest";
import { CloudPaymentsClient } from "../../src/client";
import { EscrowService } from "../../src/services/escrow";

const model = { AccumulationId: "acc-1", EscrowType: "OneToN", Transactions: [] };

describe("EscrowService", () => {
  let cli: CloudPaymentsClient;
  let svc: EscrowService;
  let fn: any;

  beforeEach(() => {
    vi.restoreAllMocks();
    cli = new CloudPaymentsClient({ publicId: "pk", apiKey: "sk" });
    svc = new EscrowService(cli);
    fn = vi.fn();
    globalThis.fetch = fn;
   });
  afterEach(() => { vi.restoreAllMocks(); });

  function ok() {
    fn.mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Map(),
      json: async () => ({ Success: true, Model: model, Message: null }),
       });
     }

  it("getInfo calls /Escrow/GetEscrowInfo endpoint", async () => {
    ok();
    await svc.getInfo({ AccumulationId: "acc-1" });
    expect(fn.mock.calls[0][0])
       .toBe("https://api.cloudpayments.ru/Escrow/GetEscrowInfo");
   });
});
