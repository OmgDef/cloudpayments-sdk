import { beforeEach, describe, expect, it, vi } from "vitest";
import { CloudPaymentsClient } from "../../src/client";
import { SubscriptionsService } from "../../src/services/subscriptions";

const model = {
  Id: "sub-1",
  AccountId: "acc",
  Description: "desc",
  Email: "user@email.com",
  Amount: 1000,
  Currency: "RUB",
  CurrencyCode: 0,
  RequireConfirmation: false,
  StartDate: "",
  StartDateIso: "",
  IntervalCode: 0,
  Interval: "Month",
  Period: 1,
  MaxPeriods: 12,
  CultureName: "ru-RU",
  StatusCode: 1,
  Status: "Active",
  SuccessfulTransactionsNumber: 2,
  FailedTransactionsNumber: 0,
  LastTransactionDate: "",
  NextTransactionDate: "",
  Receipt: "{}",
  FailoverSchemeId: "",
};

describe("SubscriptionsService", () => {
  let cli: CloudPaymentsClient;
  let svc: SubscriptionsService;
  let fn: any;

  beforeEach(() => {
    vi.restoreAllMocks();
    cli = new CloudPaymentsClient({ publicId: "pk", apiKey: "sk" });
    svc = new SubscriptionsService(cli);
    fn = vi.fn();
    globalThis.fetch = fn;
   });
  afterEach(() => { vi.restoreAllMocks(); });

  function ok() {
    fn.mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Map(),
      json: async () => ({ Success: true, Message: null, Model: model }),
       });
     }

  function okList(list: any[]) {
    fn.mockResolvedValue({
      ok: true,
      status: 200,
      headers: new Map(),
      json: async () => ({ Success: true, Message: null, Model: list }),
       });
     }

  it("create() calls /subscriptions/create", async () => {
    ok();
    await svc.create({
      AccountId: "sub-1",
      Description: "Subscription",
      Email: "e@mail.com",
      Amount: 1000,
      Currency: "RUB",
      Interval: "Month",
      Period: 1,
       });
    expect(fn.mock.calls[0][0])
       .toBe("https://api.cloudpayments.ru/subscriptions/create");
   });

  it("get() calls /subscriptions/get", async () => {
    ok();
    await svc.get({ SubscriptionId: "sub-1" });
    expect(fn.mock.calls[0][0])
       .toBe("https://api.cloudpayments.ru/subscriptions/get");
   });

  it("search() calls /subscriptions/find", async () => {
    okList();
    await svc.search({ AccountId: "acc" });
    expect(fn.mock.calls[0][0])
       .toBe("https://api.cloudpayments.ru/subscriptions/find");
   });

  it("update() calls /subscriptions/update", async () => {
    ok();
    await svc.update({ SubscriptionId: "sub-1", Description: "new" });
    expect(fn.mock.calls[0][0])
       .toBe("https://api.cloudpayments.ru/subscriptions/update");
   });

  it("cancel() calls /subscriptions/cancel", async () => {
    ok();
    await svc.cancel({ SubscriptionId: "sub-1" });
    expect(fn.mock.calls[0][0])
       .toBe("https://api.cloudpayments.ru/subscriptions/cancel");
   });
});
