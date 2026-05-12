# CloudPayments TypeScript SDK - Implementation Plan

## Overview

Build a TypeScript SDK for CloudPayments REST API (`https://api.cloudpayments.ru`) with full endpoint coverage, Vitest tests, Prettier formatting, and zero runtime dependencies.

## File Structure

```
cloudpayments-sdk/
├── package.json
├── tsconfig.json
├── vitest.config.ts
├── .prettierrc              # Prettier config
├── .prettierignore          # Prettier ignore
├── src/
│   ├── index.ts             # Barrel exports
│   ├── types.ts             # All type definitions
│   ├── constants.ts          # Enums & constants
│   ├── client.ts             # HTTP client core
│   └── services/
│       ├── payment.ts            # Payments, transactions
│       ├── subscription.ts       # Recurring / subscriptions
│       ├── order.ts              # Invoices / orders
│       ├── notification.ts       # Notification settings
│       ├── tpay.ts              # T-Pay (QR, link)
│       ├── sbp.ts              # SBP (QR, link, banks)
│       ├── sberpay.ts          # SberPay (QR, link)
│       ├── dolyami.ts           # Dolyami installment
│       ├── chargebacks.ts       # Chargebacks / complaints
│       └── escrow.ts            # Escrow / safe deals
├── tests/
│   ├── helpers/
│   │   └── mockClient.ts       # Mock fetch utilities
│   ├── client.test.ts
│   └── services/
│       ├── payment.test.ts
│       ├── subscription.test.ts
│       ├── order.test.ts
│       ├── notification.test.ts
│       ├── tpay.test.ts
│       ├── sbp.test.ts
│       ├── sberpay.test.ts
│       ├── dolyami.test.ts
│       ├── chargebacks.test.ts
│       └── escrow.test.ts
├── dist/
└── README.md
```

## Phase 1: Project Setup (Steps 1-4)

### Step 1: Initialize package.json

- name: `cloudpayments-sdk`
- type: `module`
- main: `dist/index.js`, types: `dist/index.d.ts`
- scripts: `build` (tsup), `test` (vitest), `lint` (prettier), `lint:fix`
- deps: `vitest`, `tsup`, `@types/node`

### Step 2: Configure TypeScript (`tsconfig.json`)

- `target: ES2020`, `module: ESNext`, `moduleResolution: Bundler`
- `strict: true`, `declaration: true`, `outDir: dist`, `rootDir: src`
- `esModuleInterop: true`, `skipLibCheck: true`

### Step 3: Configure Prettier (`.prettierrc`)

```json
{ "semi": true, "trailingComma": "all", "singleQuote": true, "printWidth": 100, "tabWidth": 2 }
```

### Step 4: Configure Vitest (`vitest.config.ts`)

```typescript
export default defineConfig({ test: { globals: true, environment: 'node' } });
```

## Phase 2: Core & Types (Steps 5-8)

### Step 5: Constants (`src/constants.ts`)

Define all enums:

- `CurrencyEnum`: `'RUB' | 'USD' | 'EUR' | 'GBP'`
- `PaymentSchemaEnum`: `'Single' | 'Dual'`
- `SubscriptionIntervalEnum`: `'Day' | 'Week' | 'Month'`
- `EscrowTypeEnum`: `'NToOne' | 'OneToN' | 'NToN'`
- `PaymentMethodEnum`: `'Card' | 'TcsInstallment' | 'Sbp' | 'TinkoffPay' | 'MirPay' | 'Dolyame' | 'ForeignCard' | 'SberPay'`
- `EmailBehaviorEnum`: `'Required' | 'Hidden' | 'Optional'`
- `SkinEnum`: `'classic' | 'modern'`
- `CultureEnum`: `'ru-RU' | 'en-US' | 'en-EN'`
- `OperationTypeEnum`: `'Payment' | 'Refund' | 'CardPayout' ...`
- `TaxationSystemEnum`: `0-5` (values from docs)
- `TransactionStatusEnum`: `'Authorized' | 'Completed' | 'Cancelled' | 'Declined'`
- `SubscriptionStatusEnum`: `'Active' | 'Cancelled' | 'Suspended'`
- `HttpMethodEnum`: `'GET' | 'POST'`

### Step 6: Types (`src/types.ts`)

Define all interfaces:

1. **ClientConfig**: `{ publicId: string; apiKey: string; baseUrl?: string; timeout?: number; terminalKey?: string }`
2. **BaseResponse<T>**: `{ Success: boolean; Message: string | null; Model?: T; ErrorCode: number | null }`
3. **Transaction**: All transaction fields (TransactionId, Amount, Currency, InvoiceId, CardFirstSix, CardLastFour, Status, StatusCode, etc.)
4. **PaymentResult**: Same as BaseResponse<Transaction>
5. **SubscriptionResult**: { Id, AccountId, Description, Email, Amount, Currency, Interval, Period, MaxPeriods, Status }
6. **ReceiptItem**: { label, price, quantity, amount, vat, method, object, measurementUnit, excise, ... }
7. **Receipt**: { items[], calculationPlace, taxationSystem, email, phone, isBso, amounts }
8. **UserInfo**: { firstName, lastName, accountId, phone, email, ... }
9. **RecurrentSettings**: { period, interval, maxPeriods, amount?, startDate? }
10. **EscrowSettings**: { startAccumulation, accumulationId, escrowType }
11. **Item**: { id, name, count, price }
12. **Chargeback**: { ChargeBackId, Amount, Currency, Card, Date, Type, Operation }
13. **SbpBankMember**: { id, logo, name, url }
14. All request types (30+)
15. All response/result types (20+)

### Step 7: Client (`src/client.ts`)

Build HTTP client:

- Constructor with `ClientConfig`
- `request<T>(endpoint, data, options?)` - core method
- `post<T>(endpoint, data)` - POST helper
- `get<T>(endpoint, data)` - GET helper
- Headers: `Authorization: Basic(btoa(publicId + ':' + apiKey))`, `Content-Type: application/json`
- Timeout support
- Idempotency: `X-Request-ID` header
- Error handling: `ApiError` class with code, message, model

### Step 8: Error Handling

- `ApiError` class extending `Error`
- `CloudPaymentsError` with `code`, `message`, `shouldRetry` flag
- Response error parsing → appropriate error type

## Phase 3: Service Implementation (Steps 9-18)

### Step 9: Payment Service (`src/services/payment.ts`)

Methods:
| Method | Endpoint | Body | Returns |
|--------|----------|------|---------|
| `chargeCard(data)` | POST `/payments/cards/charge` | `Cryptogram, Amount, Currency, ...` | `TransactionResult` |
| `cardAuth(data)` | POST `/payments/cards/auth` | `Cryptogram, Amount, ...` | `TransactionResult` |
| `post3ds(data)` | POST `/payments/cards/post3ds` | `PaymentId, Result` | `TransactionResult` |
| `chargeToken(data)` | POST `/payments/tokens/charge` | `PaymentId/PaymentToken, Amount, ...` | `TransactionResult` |
| `tokenAuth(data)` | POST `/payments/tokens/auth` | `PaymentId, Amount, ...` | `TransactionResult` |
| `confirm(data)` | POST `/payments/confirm` | `TransactionId, Amount` | `TransactionResult` |
| `voidAuth(data)` | POST `/payments/void` | `TransactionId` | `TransactionResult` |
| `refund(data)` | POST `/payments/refund` | `TransactionId, Amount` | `RefundResult` |
| `getTokenTopup(data)` | POST `/payments/token/topup` | `PaymentId/PaymentToken, Amount, ...` | `PaymentResult` |
| `getAltTopUp(data)` | POST `/payments/alt/topup` | `Amount, Currency, ...` | `PaymentResult` |
| `getTransaction(data)` | POST `/payments/get` | `TransactionId` | `TransactionResult` |
| `findPayment(data)` | POST `/payments/find` | `InvoiceId` | `TransactionResult` |
| `findPaymentV2(data)` | POST `/v2/payments/find` | `InvoiceId` | `TransactionResult` |
| `listTransactions(data)` | POST `/payments/list` | `From, To` | `ListResult<Transaction[]>` |
| `listTransactionsV2(data)` | POST `/v2/payments/list` | `From, To, Limit, Offset` | `ListResult<Transaction[]>` |

### Step 10: Subscription Service (`src/services/subscription.ts`)

| Method                      | Endpoint                     | Body                                                                                       | Returns                |
| --------------------------- | ---------------------------- | ------------------------------------------------------------------------------------------ | ---------------------- |
| `createRecurrent(data)`     | POST `/subscriptions/create` | `AccountId, Description, Email, Amount, Currency, Interval, Period, MaxPeriods?, receipt?` | `SubscriptionResult`   |
| `getSubscription(data)`     | POST `/subscriptions/get`    | `SubscriptionId` or `{AccountId, Email}`                                                   | `SubscriptionResult`   |
| `searchSubscriptions(data)` | POST `/subscriptions/find`   | `AccountId`                                                                                | `SubscriptionResult[]` |
| `updateSubscription(data)`  | POST `/subscriptions/update` | `SubscriptionId, ...`                                                                      | `SubscriptionResult`   |
| `cancelSubscription(data)`  | POST `/subscriptions/cancel` | `SubscriptionId`                                                                           | `{ Success }`          |

### Step 11: Order Service (`src/services/order.ts`)

| Method                | Endpoint              | Body                                        | Returns         |
| --------------------- | --------------------- | ------------------------------------------- | --------------- |
| `createInvoice(data)` | POST `/orders/create` | `Amount, Currency, ExternalId, email?, ...` | `InvoiceResult` |
| `cancelInvoice(data)` | POST `/orders/cancel` | `InvoiceId`                                 | `{ Success }`   |

### Step 12: Notification Service (`src/services/notification.ts`)

| Method               | Endpoint                                 | Body                                    | Returns                |
| -------------------- | ---------------------------------------- | --------------------------------------- | ---------------------- |
| `view(type)`         | GET `/site/notifications/{type}/get`     | `{}`                                    | `NotificationSettings` |
| `update(type, data)` | POST `/site/notifications/{type}/update` | `Email?, InvoiceEmail?, CheckUrl?, ...` | `{ Success }`          |

### Step 13: Payment Service (`src/services/payment.ts`)

...

### Step 14: TPay Service (`src/services/tpay.ts`)

| Method          | Endpoint                             | Body                     | Returns      |
| --------------- | ------------------------------------ | ------------------------ | ------------ |
| `getLink(data)` | POST `/payments/qr/tinkoffpay/link`  | `InvoiceId, Amount, ...` | `LinkResult` |
| `getQR(data)`   | POST `/payments/qr/tinkoffpay/image` | `InvoiceId, Amount, ...` | `QrResult`   |

### Step 15: SBP Service (`src/services/sbp.ts`)

Same pattern: `getLink`, `getQR`, `getBanksList`  
Endpoints: `/payments/qr/sbp/link`, `/payments/qr/sbp/image`, `/sbp/v2/banks/list`

### Step 16: SberPay Service (`src/services/sberpay.ts`)

Same pattern: `getLink`, `getQR`  
Endpoints: `/payments/qr/sberpay/link`, `/payments/qr/sberpay/image`

### Step 17: Dolyami Service (`src/services/dolyami.ts`)

| Method      | Endpoint                    | Body                              | Returns      |
| ----------- | --------------------------- | --------------------------------- | ------------ |
| `pay(data)` | POST `/payments/altpay/pay` | `InvoiceId, Amount, Items[], ...` | `LinkResult` |

### Step 18: chargebacks Service (`src/services/chargebacks.ts`)

| Method       | Endpoint                 | Body       | Returns        |
| ------------ | ------------------------ | ---------- | -------------- |
| `list(data)` | POST `/chargebacks/list` | `From, To` | `Chargeback[]` |

### Step 19: Escrow Service (`src/services/escrow.ts`)

| Method          | Endpoint                     | Body             | Returns      |
| --------------- | ---------------------------- | ---------------- | ------------ |
| `getInfo(data)` | POST `/Escrow/GetEscrowInfo` | `AccumulationId` | `EscrowInfo` |

### Step 20: Main Client (`src/client.ts`)

Add namespace service proxies:

```typescript
payments: PaymentsService
subscriptions: SubscriptionsService
orders: OrderService
notifications: NotificationService
tpay: TPayService
sbp: SbpService
sberpay: SberPayService
dolyami: DolyamiService
chargebacks: ChargebacksService
escrow: EscrowService
test(): TestResult
```

## Phase 4: Tests (Steps 21-30)

### Step 21: Client Tests (`tests/client.test.ts`) (~12 tests)

- Constructor validation (no publicId, no apiKey)
- `request()` success response
- `request()` 4xx error
- `request()` 5xx error
- `request()` JSON parse error
- `request()` timeout error
- `test()` mock success
- `test()` mock error
- Idempotency header (X-Request-ID presence)
- Custom baseUrl support
- Basic auth header encoding
- Timeout parameter

### Step 22: Payment Service Tests (`tests/services/payment.test.ts`) (~15 tests)

- chargeCard success + error
- cardAuth success
- post3ds success
- chargeToken success
- confirm success
- voidAuth success
- refund success
- getTransaction success
- findPayment success
- listTransactions success (v1 and v2)

### Step 23: Subscription Service Tests (`tests/services/subscription.test.ts`) (~8 tests)

- createRecurrent (success)
- getSubscription (success)
- searchSubscriptions (success)
- updateSubscription (success)
- cancelSubscription (success)
- error handling

### Step 24: Order Service Tests (`tests/services/order.test.ts`) (~4 tests)

- createInvoice success
- cancelInvoice success
- error handling

### Step 25: Notification Service Tests (`tests/services/notification.test.ts`) (~4 tests)

- view success
- update success
- error handling

### Step 26: TPay Service Tests (`tests/services/tpay.test.ts`) (~4 tests)

- getLink success
- getQR success

### Step 27: SBP Service Tests (`tests/services/sbp.test.ts`) (~6 tests)

- getLink success
- getQR success
- getBanksList success

### Step 28: SberPay Service Tests (`tests/services/sberpay.test.ts`) (~4 tests)

- getLink success
- getQR success

### Step 29: Dolyami/Chargebacks/Escrow Tests (~8 tests)

- dolyami.pay success
- chargebacks.list success
- escrow.getInfo success

### Step 30: Integration-style Tests (~5 tests)

- Full payment flow (auth → confirm)
- Full subscription flow

## Phase 5: Documentation (Step 31-32)

### Step 31: README.md

- Installation
- Quick Start
- Auth
- Client Config
- Full API Reference (by service)
- Error Handling
- Test Examples
- Migration Guide

### Step 32: Additional Docs

- `CONTRIBUTING.md` (optional)
- `CHANGELOG.md` (initial)

## API Reference (Key Points)

### Core

- **Base URL**: `https://api.cloudpayments.ru`
- **Auth**: HTTP Basic (publicId = username, apiKey = password)
- **Format**: JSON (request/response)
- **Idempotency**: `X-Request-ID` header, valid 1 hour
- **HMAC**: HMAC-SHA256 via `X-Content-HMAC`, `Content-HMAC` headers for webhook verification

### Webhook Verification

All notifications include:

- `X-Content-HMAC`: HMAC-SHA256 of URL-decoded params
- `Content-HMAC`: HMAC-SHA256 of URL-encoded params
- Secret key = API key from CloudPayments dashboard

### Success Flow

1. Widget → collect card → get cryptogram
2. POST cryptogram + amount to `POST /payments/cards/charge`
3. Server → `Pay` webhook + charges card

### Test Cards

- `4242 4242 4242 4242` (Visa 3DS → success)
- `4000 0000 0000 3055` (Visa no 3DS → success)
