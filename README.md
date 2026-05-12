# CloudPayments TypeScript SDK

A comprehensive, high-performance TypeScript library for interacting with the [CloudPayments REST API](https://api.cloudpayments.ru). This SDK follows a modular service-oriented architecture to provide type safety and ease of use in both Node.js and browser environments.

## Features

- 🚀 **Zero Runtime Dependencies**: Built using native `fetch` and TypeScript.
- 🛡️ **Full Type Safety**: Complete interface coverage for all API request and response models.
- 📦 **Modular Design**: Grouped by domain (Payments, Subscriptions, Orders, etc.) for better DX.
- ✅ **Tested**: Full test coverage with Vitest.

---

## Installation

Install via npm, yarn, or pnpm:

```bash
npm install cloudpayments-sdk
# or
yarn add cloudpayments-sdk
# or
pnpm add cloudpayments-sdk
```

---

## Usage Guide

### Initialization

To initialize the client, you need your `publicId` and `apiKey` from the CloudPayments dashboard.

```typescript
import { CloudPayments } from 'cloudpayments-sdk';

const api = new CloudPayments({
  publicId: 'your_public_terminal_id',
  apiKey: 'your_api_secret_key',
  baseUrl: 'https://api.cloudpayments.ru', // Optional: default is https://api.cloudpayments.ru
  timeout: 30000, // Optional: ms (default 30000)
  logger: new ConsoleLogger(), // Optional: see Logging section below
});
```

### Basic Example: Card Payment

```typescript
async function processPayment() {
  try {
    const transaction = await api.payments.chargeCard({
      publicTerminalId: 'your_terminal_id',
      amount: 1500,
      currency: 'RUB',
      cryptogram: 'abc123xyz', // Securely obtained from widget/checkout
      description: 'Monthly Subscription',
    });

    console.log('Payment Successful!', transaction.TransactionId);
  } catch (error) {
    console.error('Payment Failed:', error.message);
  }
}
```


---

## Logging

Enable request/response logging with the built-in `ConsoleLogger`. Pass an optional `logger` in `ClientConfig`.

```typescript
import { CloudPayments, ConsoleLogger } from 'cloudpayments-sdk';

const logger = new ConsoleLogger('MyApp'); // prefix appears in log lines

const api = new CloudPayments({
  publicId: 'your_public_terminal_id',
  apiKey: 'your_api_secret_key',
  logger,
});
```

### ConsoleLogger Output

`ConsoleLogger` prints to stderr with three lifecycle events:

| Event           | When                                          | Example Output                                                        |
| :-------------- | :-------------------------------------------- | :-------------------------------------------------------------------- |
| **request**     | Before sending the HTTP call                  | `[MyApp] POST https://api.cloudpayments.ru/payments/cards/charge`     |
| **response**    | After a successful response                   | `[MyApp] POST https://api.cloudpayments.ru/payments/cards/charge 200 (42ms)` |
| **error**       | On network or client-side errors              | `[MyApp] POST https://api.cloudpayments.ru/payments/cards/charge ERROR: timeout` |

### Custom Logger

Implement the `Logger` interface for custom destinations (files, log aggregation services, etc.):

```typescript
import { CloudPayments, Logger } from 'cloudpayments-sdk';

class MyLogger implements Logger {
  request(method: string, url: string, _headers: Record<string, unknown>, body?: string) {
    console.log('>>>', method, url, body);
  }
  response(method: string, url: string, status: number, ms: number) {
    console.log('<<<', method, url, status, ms + 'ms');
  }
  error(method: string, url: string, message: string) {
    console.error('!!', method, url, message);
  }
}

const api = new CloudPayments({
  publicId: '...',
  apiKey: '...',
  logger: new MyLogger(),
});
```
## API Reference

### 💳 Payments Service (`api.payments`)

Handles all card-related operations, including single/dual stage and tokenization.

| Method               | Endpoint Path             | Description                           |
| :------------------- | :------------------------ | :------------------------------------ |
| `chargeCard()`       | `/payments/cards/charge`  | One-step payment (Single)             |
| `cardAuth()`         | `/payments/cards/auth`    | Two-step authorization (Dual)         |
| `post3ds()`          | `/payments/cards/post3ds` | 3D Secure completion                  |
| `chargeToken()`      | `/payments/tokens/charge` | Payment using a card token            |
| `authToken()`        | `/payments/tokens/auth`   | Authorization using a token           |
| `confirm()`          | `/payments/confirm`       | Confirm authorization (Dual)          |
| `voidAuth()`         | `/payments/void`          | Cancel an authorized transaction      |
| `refund()`           | `/payments/refund`        | Refund money to card                  |
| `getTransaction()`   | `/payments/get`           | Retrieve specific transaction details |
| `findPayment()`      | `/payments/find`          | Find payment by InvoiceId             |
| `listTransactions()` | `/payments/list`          | List transactions (date range)        |

### 🔄 Subscriptions Service (`api.subscriptions`)

Man-age recurring payments and subscription lifec_ycles.

| Method     | Endpoint Path           | Description                       |
| :--------- | :---------------------- | --------------------------------- |
| `create()` | `/subscriptions/create` | Create a new recurring plan       |
| `get()`    | `/subscriptions/get`    | Get individual subscription info  |
| `search()` | `/subscriptions/find`   | Search subscriptions by AccountId |
| `update()` | `/subscriptions/update` | Modify active subscription        |
| `cancel()` | `/subscriptions/cancel` | Terminate a subscription          |

### 📦 Orders Service (`api.orders`)

Manage invoice creation and lifecycle for email-based payments.

| Method            | Endpoint Path    | Description                      |
| :---------------- | :--------------- | -------------------------------- |
| `createInvoice()` | `/orders/create` | Create invoice to send via email |
| `cancelInvoice()` | `/orders/cancel` | Cancel a pending invoice         |

### 📱 Modern Payment Methods

High-level services for modern, one-click mobile payment methods.

| Method      | Service       | Path                            | Feature              |
| :---------- | :------------ | :------------------------------ | :------------------- |
| `getLink()` | `api.tpay`    | `/payments/qr/tinkoffpay/link`  | Tinkoff Pay Link     |
| `getQR()`   | `api.tpay`    | `/payments/qr/tinkoffpay/image` | Tinkoff Pay QR       |
| `getLink()` | `api.sbp`     | `/payments/qr/sbp/link`         | SBP Payment Link     |
| `getQR()`   | `api.sbp`     | `/payments/qr/sbp/image`        | SBP QR Code          |
| `getLink()` | `api.sberpay` | `/payments/qr/sberpay/link`     | SberPay Link         |
| `getQR()`   | `api.sberpay` | `/payments/qr/sberpay/image`    | SberPay QR Code      |
| `pay()`     | `api.dolyami` | `/payments/altpay/pay`          | Dolyami Installments |

### 🛠️ Utilities & Admin

- **`api.test()`**: Check API connectivity and server time.
- **`api.notifications`**: Manage webhook settings (`get()`, `update()`).
- **`api.chargebacks`**: List chargeback history (`list()`).
- **`api.escrow`**: Safe deal information retrieval (`getInfo()`).

---

## Error Handling

The SDK throws a custom `CloudPaymentsError`. This class contains the API response message and relevant status codes for programmatic handling.

```typescript
import { CloudPaymentsError } from 'cloudpayments-sdk';

try {
  await api.payments.chargeCard({ ... });
} catch (err) {
  if (err instanceof CloudPaymentsError) {
    console.error(`Error Code: ${err.code}`);
    console.error(`Message: ${err.message}`);
  } else {
    // Handle network or unexpected errors
    console.error('Unexpected Error:', err);
  }
}
```

---

## Development

### Running Tests

The SDK is tested using **Vitest**. To run the test suite:

```bash
npm test
```

### Building for Distribution

To generate production-ready, bundled ES modules with type declarations:

```bash
npm run build
```

## License

[MIT](LICENSE)
