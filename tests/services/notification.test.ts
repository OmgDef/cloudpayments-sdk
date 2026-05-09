import { beforeEach, describe, expect, it, vi } from "vitest";
import { CloudPaymentsClient } from "../../src/client";
import { NotificationsService } from "../../src/services/notifications";

const model = {
  Check: "https://check.url",
  Email: "e@email.com",
  InvoiceEmail: "ie@email.com",
  Pay: "https://pay.url",
  Fail: "https://fail.url",
  Confirm: "https://confirm.url",
  Refund: "https://refund.url",
  Recurrent: "https://rc.url",
  Cancel: "https://cancel.url",
};

describe("NotificationsService", () => {
  let cli: CloudPaymentsClient;
  let svc: NotificationsService;
  let fn: any;

  beforeEach(() => {
    vi.restoreAllMocks();
    cli = new CloudPaymentsClient({ publicId: "pk", apiKey: "sk" });
    svc = new NotificationsService(cli);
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

  it("get Check returns correct endpoint", async () => {
    ok();
    await svc.get("Check");
    expect(fn.mock.calls[0][0])
       .toBe("https://api.cloudpayments.ru/site/notifications/Check/get");
   });

  it("get Pay returns correct endpoint", async () => {
    ok();
    await svc.get("Pay");
    expect(fn.mock.calls[0][0])
       .toBe("https://api.cloudpayments.ru/site/notifications/Pay/get");
   });

  it("update Check settings", async () => {
    ok();
    await svc.update("Check", { CheckUrl: "https://new-check.url" });
    expect(fn.mock.calls[0][0])
       .toBe("https://api.cloudpayments.ru/site/notifications/Check/update");
   });
});
