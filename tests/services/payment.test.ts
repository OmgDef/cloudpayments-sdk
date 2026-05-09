import { beforeEach, describe, expect, it, vi } from "vitest";
import { CloudPaymentsClient } from "../../src/client";
import { PaymentService } from "../../src/services/payment";

const model = {
  TransactionId: 42,
  Amount: "1000",
  Currency: "RUB",
  Status: "Completed",
  StatusCode: 1,
  InvoiceId: "inv-123",
};

describe("PaymentService", () => {
  let cli: CloudPaymentsClient;
  let svc: PaymentService;
  let fn: any;

  beforeEach(() => {
    vi.restoreAllMocks();
    cli = new CloudPaymentsClient({ publicId: "pk", apiKey: "sk" });
    svc = new PaymentService(cli);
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
      json: async () => ({ Success: true, Message: null, Model: model }),
    });
  }

  it("chargeCard calls /payments/cards/charge", async () => {
    ok();
    await svc.chargeCard({
      publicTerminalId: "pk",
      amount: 1000,
      currency: "RUB",
      cryptogram: "abc",
    });
    expect(fn.mock.calls[0][0]).toBe("https://api.cloudpayments.ru/payments/cards/charge");
  });

  it("cardAuth calls /payments/cards/auth", async () => {
    ok();
    await svc.cardAuth({
      publicTerminalId: "pk",
      amount: 1000,
      currency: "RUB",
      cryptogram: "abc",
    });
    expect(fn.mock.calls[0][0]).toBe("https://api.cloudpayments.ru/payments/cards/auth");
  });

  it("post3ds calls /payments/cards/post3ds", async () => {
    ok();
    await svc.post3ds({ PaymentId: "pay", Result: 1 });
    expect(fn.mock.calls[0][0]).toBe("https://api.cloudpayments.ru/payments/cards/post3ds");
  });

  it("chargeToken calls /payments/tokens/charge", async () => {
    ok();
    await svc.chargeToken({
      publicTerminalId: "pk",
      amount: 100,
      cardHolderVerifyCard: true,
      currency: "RUB",
      paymentId: "pay_id",
    });
    expect(fn.mock.calls[0][0])
      .toBe("https://api.cloudpayments.ru/payments/tokens/charge");
  });

  it("authToken calls /payments/tokens/auth", async () => {
    ok();
    await svc.authToken({
      publicTerminalId: "pk",
      amount: 100,
      cardHolderVerifyCard: true,
      currency: "RUB",
      paymentId: "pay",
    });
    expect(fn.mock.calls[0][0])
      .toBe("https://api.cloudpayments.ru/payments/tokens/auth");
  });

  it("confirm calls /payments/confirm", async () => {
    ok();
    await svc.confirm({ TransactionId: 1 });
    expect(fn.mock.calls[0][0]).toBe("https://api.cloudpayments.ru/payments/confirm");
  });

  it("voidAuth calls /payments/void", async () => {
    ok();
    await svc.voidAuth({ TransactionId: 1 });
    expect(fn.mock.calls[0][0]).toBe("https://api.cloudpayments.ru/payments/void");
  });

  it("refund calls /payments/refund", async () => {
    ok();
    await svc.refund({ TransactionId: 1 });
    expect(fn.mock.calls[0][0]).toBe("https://api.cloudpayments.ru/payments/refund");
  });

  it("getTransaction calls /payments/get", async () => {
    ok();
    await svc.getTransaction({ TransactionId: 42 });
    expect(fn.mock.calls[0][0])
      .toBe("https://api.cloudpayments.ru/payments/get");
  });

  it("findPayment calls /payments/find", async () => {
    ok();
    await svc.findPayment({ InvoiceId: "inv-1" });
    expect(fn.mock.calls[0][0])
      .toBe("https://api.cloudpayments.ru/payments/find");
  });

  it("listTransactions calls /payments/list", async () => {
    ok();
    await svc.listTransactions({ From: "2024-01-01", To: "2024-01-31" });
    expect(fn.mock.calls[0][0])
      .toBe("https://api.cloudpayments.ru/payments/list");
  });

  it("listTransactionsV2 calls /v2/payments/list", async () => {
    ok();
    await svc.listTransactionsV2({ From: "x", To: "x", Limit: 10, Offset: 0 });
    expect(fn.mock.calls[0][0])
      .toBe("https://api.cloudpayments.ru/v2/payments/list");
  });

  it("getPaymentId calls /payments/getpaymentid", async () => {
    ok();
    await svc.getPaymentId({ Data: "cryptogram" });
    expect(fn.mock.calls[0][0])
      .toBe("https://api.cloudpayments.ru/payments/getpaymentid");
  });

  it("check calls /payments/check", async () => {
    ok();
    await svc.check({ PublicTerminalId: "pk", Data: "data" });
    expect(fn.mock.calls[0][0]).toBe("https://api.cloudpayments.ru/payments/check");
  });
});
