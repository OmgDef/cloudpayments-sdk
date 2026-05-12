import type * as constants from './constants';
import { PaymentMethod } from './payment-method';

/** Request logging interface */
export interface Logger {
  request(method: string, url: string, headers: Record<string, string>, body?: string): void;
  response(method: string, url: string, status: number, duration: number): void;
  error(method: string, url: string, error: string): void;
}

/** Configuration for client */
export interface ClientConfig {
  publicId: string;
  apiKey: string;
  baseUrl?: string;
  terminalKey?: string;
  timeout?: number;
  logger?: Logger;
}

/** Base API response wrapper */
export interface ApiResponse<TModel = unknown> {
  Success: boolean;
  Message: string | null;
  Model?: TModel | null;
  ErrorCode?: number | null;
}

/** Result wrapper with transaction link */
export type PaymentResult<T = PaymentModel> = ApiResponse<T> & {
  PaymentLink?: string;
};

/** Error response */
export interface ApiErrorResponse {
  Success: false;
  Message: string | null;
  ErrorCode: number | null;
}

/** Transaction model */
export interface PaymentModel {
  ReasonCode: number | null;
  PublicId: string | null;
  TerminalUrl: string | null;
  TransactionId: number | null;
  Amount: number | string | null;
  Currency: string | null;
  CurrencyCode: number | null;
  PaymentAmount: number | null;
  PaymentCurrency: string | null;
  PaymentCurrencyCode: number | null;
  InvoiceId: string | null;
  AccountId: string | null;
  Email: string | null;
  Description: string | null;
  JsonData: Record<string, unknown> | string | null;
  CreatedDate: string | null;
  PayoutDate: string | null;
  PayoutAmount: number | null;
  CreatedDateIso: string | null;
  AuthDate: string | null;
  AuthDateIso: string | null;
  ConfirmDate: string | null;
  ConfirmDateIso: string | null;
  AuthCode: string | null;
  TestMode: boolean | null;
  Rrn: string | null;
  OriginalTransactionId: number | null;
  FallBackScenarioDeclinedTransactionId: number | null;
  IpAddress: string | null;
  IpCountry: string | null;
  IpCity: string | null;
  IpRegion: string | null;
  IpDistrict: string | null;
  IpLatitude: number | null;
  IpLongitude: number | null;
  CardFirstSix: string | null;
  CardLastFour: string | null;
  CardExpDate: string | null;
  CardType: string | null;
  CardProduct: string | null;
  CardCategory: string | null;
  EscrowAccumulationId: string | null;
  IssuerBankCountry: string | null;
  Issuer: string | null;
  CardTypeCode: number | null;
  Status: string | null;
  StatusCode: number | null;
  CultureName: string | null;
  Reason: string | null;
  CardHolderMessage: string | null;
  Type: number | null;
  Refunded: boolean | null;
  Name: string | null;
  Token: string | null;
  SubscriptionId: string | null;
  GatewayName: string | null;
  AndroidPay: boolean | null;
  WalletType: string | null;
  TotalFee: number | null;
  VatAboveTotalFee: number | null;
  ProcessorAndPartnerFee: number | null;
  VatWithinProcessorFee: number | null;
  IsLocalOrder: boolean | null;
  HideInvoiceId: boolean | null;
  Gateway: number | null;
  MasterPass: boolean | null;
  TransactionIsInProcess: boolean | null;
}

/** Refund result model */
export interface RefundModel {
  TransactionId: number | null;
  PaymentTransactionId: number | null;
  Amount: number | null;
  DateTime: string | null;
  OperationType: number | null;
  InvoiceId: string | null;
  AccountId: string | null;
  Email: string | null;
  Data: string | null;
  Rrn: string | null;
  CustomFields: unknown;
}

/** Test model */
export interface TestModel {
  Version: string | null;
  Time: string | null;
  Timezone: string | null;
}

/** Receipt item */
export interface ReceiptItem {
  label: string;
  price: number;
  quantity?: number;
  amount: number;
  vat: number;
  method?: number;
  object?: number;
  measurementUnit?: string;
  excise?: number;
  countryOriginCode?: string;
  customsDeclarationNumber?: string;
  ProductCodeData?: { CodeProductNomenclature: string };
  AgentSign?: number;
  AgentData?: AgentData;
  PurveyorData?: PurveyorData;
}

/** Agent data for receipts */
export interface AgentData {
  AgentOperationName: string | null;
  PaymentAgentPhone: string | null;
  PaymentReceiverOperatorPhone: string | null;
  TransferOperatorPhone: string | null;
  TransferOperatorName: string | null;
  TransferOperatorAddress: string | null;
  TransferOperatorInn: string | null;
}

/** Purveyor data for receipts */
export interface PurveyorData {
  Phone: string;
  Name: string;
  Inn: string;
}

/** Receipt */
export interface Receipt {
  items: ReceiptItem[];
  calculationPlace?: string;
  taxationSystem: number | null;
  email?: string;
  phone?: string;
  customerInfo?: string;
  customerInn?: string;
  isBso?: boolean;
  amounts?: ReceiptAmounts;
}

/** Receipt amounts */
export interface ReceiptAmounts {
  electronic: number;
  advancePayment: number;
  credit: number;
  provision: number;
}

/** UserInfo */
export interface UserInfo {
  accountId: string;
  firstName: string;
  lastName: string;
  middleName: string;
  fullName: string;
  birth: string;
  address: string;
  street: string;
  city: string;
  country: string;
  phone: string;
  postCode: string;
  email: string;
  customField?: { name: string; value: string };
}

/** Recurrent settings */
export interface RecurrentSettings {
  period: number;
  interval:
    | (typeof constants.SubscriptionInterval)['Day']
    | (typeof constants.SubscriptionInterval)['Week']
    | (typeof constants.SubscriptionInterval)['Month'];
  maxPeriods: number;
  amount?: number;
  startDate?: string;
  receipt?: Receipt;
}

/** Escrow settings */
export interface EscrowSettings {
  startAccumulation: boolean;
  accumulationId: string | null;
  escrowType:
    | (typeof constants.EscrowType)['NToOne']
    | (typeof constants.EscrowType)['OneToN']
    | (typeof constants.EscrowType)['NToN'];
}

/** Line item */
export interface LineItem {
  id: string;
  name: string;
  count: number;
  price: number;
  label?: string;
  quantity?: number | null;
}

/** Metadata */
export interface Metadata {
  [key: string]: unknown;
}

/**
 * Charge by cryptogram - payments/cards/charge
 */
export interface ChargeRequest {
  publicTerminalId: string;
  amount: number;
  currency: 'RUB' | 'USD' | 'EUR' | 'GBP';
  cryptogram: string;
  currencyRate?: string;
  cardHolderVerifyCard?: boolean;
  culture?: string;
  description?: string;
  expirationInterval?: number;
  externalId?: string;
  receiptEmail?: string;
  retryPayment?: boolean;
  restrictedPaymentMethods?: PaymentMethod[];
  recurring?: RecurrentSettings;
  escrow?: EscrowSettings;
  items?: LineItem[];
  userInfo?: UserInfo;
  metadata?: Metadata;
  successRedirectUrl?: string;
  failRedirectUrl?: string;
  tokenize?: boolean;
  emailBehavior?: string;
}

/**
 * Authorize by cryptogram - payments/cards/auth
 */
export interface AuthRequest {
  publicTerminalId: string;
  amount: number;
  currency: 'RUB' | 'USD' | 'EUR' | 'GBP';
  cryptogram: string;
  currencyRate?: string;
  cardHolderVerifyCard?: boolean;
  culture?: string;
  description?: string;
  expirationInterval?: number;
  externalId?: string;
  receiptEmail?: string;
  retryPayment?: boolean;
  restrictedPaymentMethods?: PaymentMethod[];
  recurring?: RecurrentSettings;
  escrow?: EscrowSettings;
  items?: LineItem[];
  userInfo?: UserInfo;
  metadata?: Metadata;
  successRedirectUrl?: string;
  failRedirectUrl?: string;
  tokenize?: boolean;
  emailBehavior?: string;
}

/** 3DS confirmation - payments/cards/post3ds */
export interface Post3dsRequest {
  PaymentId: string;
  Result: 1 | 2 | 3;
}

/** Charge token - payments/tokens/charge */
export interface ChargeTokenRequest {
  publicTerminalId: string;
  amount: number;
  cardHolderVerifyCard: boolean;
  currency: 'RUB' | 'USD' | 'EUR' | 'GBP';
  currencyRate?: string;
  culture?: string;
  description?: string;
  expirationInterval?: number;
  externalId?: string;
  receiptEmail?: string;
  retryPayment?: boolean;
  paymentId?: string;
  paymentToken?: string;
  restrictedPaymentMethods?: PaymentMethod[];
  escrow?: EscrowSettings;
  items?: LineItem[];
  userInfo?: UserInfo;
  metadata?: Metadata;
  successRedirectUrl?: string;
  failRedirectUrl?: string;
  tokenize?: boolean;
  emailBehavior?: string;
}

/** Auth token - payments/tokens/auth */
export interface AuthTokenRequest {
  publicTerminalId: string;
  amount: number;
  cardHolderVerifyCard: boolean;
  currency: 'RUB' | 'USD' | 'EUR' | 'GBP';
  currencyRate?: string;
  culture?: string;
  description?: string;
  expirationInterval?: number;
  externalId?: string;
  receiptEmail?: string;
  retryPayment?: boolean;
  paymentId?: string;
  paymentToken?: string;
  restrictedPaymentMethods?: PaymentMethod[];
  escrow?: EscrowSettings;
  items?: LineItem[];
  userInfo?: UserInfo;
  metadata?: Metadata;
  successRedirectUrl?: string;
  failRedirectUrl?: string;
  tokenize?: boolean;
  emailBehavior?: string;
}

/** Confirm auth - payments/confirm */
export interface ConfirmRequest {
  TransactionId: number;
  Amount?: number;
}

/** Void auth - payments/void */
export interface VoidAuthRequest {
  TransactionId: number;
}

/** Refund - payments/refund */
export interface RefundRequest {
  TransactionId: number;
  Amount?: number;
}

/** Get transaction - payments/get */
export interface GetTransactionRequest {
  TransactionId: number;
}

/** Find invoice - payments/find */
export interface FindPaymentRequest {
  InvoiceId: string;
}

/** List transactions - payments/list */
export interface ListTransactionsRequest {
  From: string;
  To: string;
}

/** List transactions v2 - v2/payments/list */
export interface ListTransactionsV2Request {
  From: string;
  To: string;
  Limit: number;
  Offset: number;
}

/** Get paymentId - payments/getpaymentid */
export interface GetPaymentIdRequest {
  Data: string;
}

/** Check - payments/check */
export interface CheckRequest {
  PublicTerminalId: string;
  Data: string;
}

/** Subscriptions */
export interface CreateRecurrentRequest {
  AccountId: string;
  Description: string;
  Email: string;
  Amount: number;
  Currency: 'RUB' | 'USD' | 'EUR' | 'GBP';
  Interval:
    | (typeof constants.SubscriptionInterval)['Day']
    | (typeof constants.SubscriptionInterval)['Week']
    | (typeof constants.SubscriptionInterval)['Month'];
  Period: number;
  MaxPeriods?: number;
  Receipt?: Receipt;
  Culture?: string;
}

export interface GetSubscriptionRequest {
  SubscriptionId?: string;
  AccountId?: string;
  Email?: string;
}

export interface SearchSubscriptionsRequest {
  AccountId: string;
}

export interface UpdateSubscriptionRequest {
  SubscriptionId: string;
  Description?: string;
  Email?: string;
  Amount?: number;
  Currency?: string;
  Interval?:
    | (typeof constants.SubscriptionInterval)['Day']
    | (typeof constants.SubscriptionInterval)['Week']
    | (typeof constants.SubscriptionInterval)['Month'];
  Period?: number;
  MaxPeriods?: number;
  Culture?: string;
  Receipt?: Receipt;
}

/** Subscription model */
export interface SubscriptionModel {
  Id: string;
  AccountId: string;
  Description: string;
  Email: string;
  Amount: number;
  Currency: string;
  CurrencyCode: number;
  RequireConfirmation: boolean;
  StartDate: string;
  StartDateIso: string;
  IntervalCode: number;
  Interval: string;
  Period: number;
  MaxPeriods: number;
  CultureName: string;
  StatusCode: number;
  Status: string;
  SuccessfulTransactionsNumber: number;
  FailedTransactionsNumber: number;
  LastTransactionDate: string;
  NextTransactionDate: string;
  Receipt: Record<string, unknown> | string;
  FailoverSchemeId: string;
}

/** Payment ID model */
export interface PaymentIdModel {
  PaymentId: string;
  PaymentToken: string;
  CardFirstSix: string;
  CardLastFour: string;
  CardExpDate: string;
  CardType: string;
  CardProduct: string;
}

/** Orders / Invoices */
export interface CreateInvoiceRequest {
  PublicTerminalId: string;
  Amount: number;
  Currency: 'RUB' | 'USD' | 'EUR' | 'GBP';
  ExternalId: string;
  Email?: string;
  Description?: string;
  receipt?: string;
  metadata?: Metadata;
  userInfo?: UserInfo;
}

/** Notification settings */
export interface NotificationSettings {
  Check: string;
  Email: string;
  InvoiceEmail: string;
  Pay: string;
  Fail: string;
  Confirm: string;
  Refund: string;
  Recurrent: string;
  Cancel: string;
}

export interface UpdateNotificationRequest {
  Email?: string;
  InvoiceEmail?: string | null;
  CheckUrl?: string | null;
  Check?: string | null;
  PayUrl?: string | null;
  Pay?: string | null;
  FailUrl?: string | null;
  Fail?: string | null;
  RefundUrl?: string | null;
  Refund?: string | null;
  ConfirmUrl?: string | null;
  Confirm?: string | null;
  RecurrentUrl?: string | null;
  Recurrent?: string | null;
  CancelUrl?: string | null;
  Cancel?: string | null;
}

/** T-Pay QR */
export interface TPayQrRequest {
  InvoiceId: string;
}

export interface TPayLinkRequest {
  InvoiceId: string;
  Amount: number;
  Currency: 'RUB' | 'USD' | 'EUR' | 'GBP';
  Description: string;
}

/** SBP */
export interface SbpLinkRequest {
  Amount: number;
  Currency: 'RUB' | 'USD' | 'EUR' | 'GBP';
  description?: string;
  ExternalId: string;
  Email?: string;
  Culture?: string;
  metadata?: Metadata;
  userInfo?: UserInfo;
  receipt?: string;
  escrow?: EscrowSettings;
}

export interface SbpPayRequest {
  Amount: number;
  Currency: 'RUB' | 'USD' | 'EUR' | 'GBP';
  description?: string;
  ExternalId: string;
  Email?: string;
  Culture?: string;
  metadata?: Metadata;
  userInfo?: UserInfo;
  receipt?: string;
}

/** SberPay */
export interface SberPayLinkRequest {
  Amount: number;
  Currency: 'RUB' | 'USD' | 'EUR' | 'GBP';
  description?: string;
  ExternalId: string;
  Email?: string;
  Culture?: string;
  metadata?: Metadata;
  userInfo?: UserInfo;
  receipt?: string;
}

/** Dolyami */
export interface DolyamiPayRequest {
  publicTerminalId: string;
  externalId: string;
  amount: number;
  currency: 'RUB' | 'USD' | 'EUR' | 'GBP';
  items: LineItem[];
  culture?: string;
  description?: string;
  receipt?: string;
  metadata?: Metadata;
}

/** Chargebacks */
export interface Chargeback {
  ChargeBackId: string | null;
  TransactionId: number | null;
  TerminalUrl: string | null;
  Amount: number | null;
  Currency: string | null;
  Type: string | null;
  Operation: string | null;
  Card: string | null;
  Gateway: string | null;
  Date: string | null;
}

export interface ChargebacksRequest {
  From: string;
  To: string;
}

/** Escrow */
export interface EscrowInfoRequest {
  AccumulationId: string;
}

export interface EscrowInfo {
  AccumulationId: string;
  EscrowType: string | null;
  Transactions: PaymentModel[];
}

/** Widget result */
export interface WidgetResult {
  type: string;
  status: string;
  InvoiceId: string;
  TransactionId: number;
}

/** Widget error */
export interface WidgetError {
  type: 'error';
  status: 'error';
  code: number;
  message: string;
}

/** Notification response bodies */
export interface CheckNotification {
  TransactionId: number | null;
  Amount: number | null;
  Currency: number | null;
  PaymentAmount: number | null;
  PaymentCurrency: number | null;
  DateTime: string | null;
  CardId: string | null;
  CardFirstSix: string | null;
  CardLastFour: string | null;
  CardType: string | null;
  CardExpDate: string | null;
  TestMode: boolean | null;
  OperationType: number | null;
  InvoiceId: string | null;
  AccountId: string | null;
  SubscriptionId: string | null;
  TokenRecipient: string | null;
  Name: string | null;
  Email: string | null;
  IpAddress: string | null;
  IpCountry: string | null;
  IpCity: string | null;
  IpRegion: string | null;
  IpLatitude: number | null;
  IpLongitude: number | null;
  CardProduct: string | null;
  Issuer: string | null;
  IssuerBankCountry: string | null;
  Description: string | null;
  PaymentMethod: string | null;
  Data: string | null;
}

export interface PayNotification {
  TransactionId: number | null;
  Amount: number | null;
  Currency: number | null;
  PaymentAmount: number | null;
  PaymentCurrency: number | null;
  DateTime: string | null;
  CardId: string | null;
  CardFirstSix: string | null;
  CardLastFour: string | null;
  CardType: string | null;
  CardExpDate: string | null;
  TestMode: boolean | null;
  OperationType: number | null;
  InvoiceId: string | null;
  AccountId: string | null;
  SubscriptionId: string | null;
  TokenRecipient: string | null;
  Name: string | null;
  Email: string | null;
  IpAddress: string | null;
  IpCountry: string | null;
  IpCity: string | null;
  IpRegion: string | null;
  IpLatitude: number | null;
  IpLongitude: number | null;
  CardProduct: string | null;
  Issuer: string | null;
  IssuerBankCountry: string | null;
  Description: string | null;
  PaymentMethod: string | null;
  Data: string | null;
  AuthCode: string | null;
  GatewayName: string | null;
  Token: string | null;
  TotalFee: number | null;
  CustomFields: unknown;
  VatAboveTotalFee: number | null;
  ProcessorAndPartnerFee: number | null;
  VatWithinProcessorFee: number | null;
  Rrn: string | null;
}

export interface FailNotification {
  TransactionId: number | null;
  Amount: number | null;
  Currency: number | null;
  PaymentAmount: number | null;
  PaymentCurrency: number | null;
  DateTime: string | null;
  CardId: string | null;
  CardFirstSix: string | null;
  CardLastFour: string | null;
  CardType: string | null;
  CardExpDate: string | null;
  TestMode: boolean | null;
  OperationType: number | null;
  InvoiceId: string | null;
  AccountId: string | null;
  SubscriptionId: string | null;
  TokenRecipient: string | null;
  Name: string | null;
  Email: string | null;
  IpAddress: string | null;
  IpCountry: string | null;
  IpCity: string | null;
  IpRegion: string | null;
  IpLatitude: number | null;
  IpLongitude: number | null;
  CardProduct: string | null;
  Issuer: string | null;
  IssuerBankCountry: string | null;
  Description: string | null;
  PaymentMethod: string | null;
  Data: string | null;
  CustomFields: unknown;
  Reason: string | null;
  ReasonCode: number | null;
  Rrn: string | null;
}

export interface RefundNotification {
  TransactionId: number | null;
  PaymentTransactionId: number | null;
  Amount: number | null;
  DateTime: string | null;
  OperationType: number | null;
  InvoiceId: string | null;
  AccountId: string | null;
  Email: string | null;
  Data: string | null;
  Rrn: string | null;
  CustomFields: unknown;
}

export interface CancelNotification {
  TransactionId: number | null;
  Amount: number | null;
  DateTime: string | null;
  InvoiceId: string | null;
  AccountId: string | null;
  Email: string | null;
  Data: string | null;
  Rrn: string | null;
}

/** Link result for QR/payment link endpoints */
export interface LinkResult {
  Success: boolean;
  Message: string | null;
  Model?: {
    PaymentLink: string;
  } | null;
  ErrorCode?: number | null;
}

/** QR code result */
export interface QrResult {
  Success: boolean;
  Message: string | null;
  Model?: {
    QrData: string;
  } | null;
  ErrorCode?: number | null;
}

/** List result */
export interface ListResult<T> {
  Success: boolean;
  Message: string | null;
  Model?: T;
  ErrorCode?: number | null;
}

/** Result type for the /test endpoint */
export interface TestResult {
  Success: boolean;
  Message: string | null;
  Model?: TestModel;
  ErrorCode?: number | null;
}
