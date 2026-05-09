import type * as constants from "./constants";

/** Configuration for client */
export interface ClientConfig {
   publicId: string;
   apiKey: string;
   baseUrl?: string;
   terminalKey?: string;
   timeout?: number;
}

/** Base API response wrapper */
export interface BaseResponse<TModel = unknown> {
   Success: boolean;
   Message: string | null;
   Model?: TModel | null;
   ErrorCode?: number | null;
}

/** Result wrapper with transaction */
export type PaymentResult<T = PaymentModel> = {
  Success: boolean;
  Message: string | null;
  Model?: T | null;
  ErrorCode?: number | null;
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
   ReasonCode: number;
   PublicId: string;
   TerminalUrl: string;
   TransactionId: number;
   Amount: number | string;
   Currency: string;
   CurrencyCode: number;
   PaymentAmount: number;
   PaymentCurrency: string;
   PaymentCurrencyCode: number;
   InvoiceId: string;
   AccountId: string;
   Email: string;
   Description: string;
   JsonData: Record<string, unknown> | string;
   CreatedDate: string;
   PayoutDate: string;
   PayoutAmount: number;
   CreatedDateIso: string;
   AuthDate: string;
   AuthDateIso: string;
   ConfirmDate: string;
   ConfirmDateIso: string;
   AuthCode: string;
   TestMode: boolean;
   Rrn: string;
   OriginalTransactionId: number;
   FallBackScenarioDeclinedTransactionId: number;
   IpAddress: string;
   IpCountry: string;
   IpCity: string;
   IpRegion: string;
   IpDistrict: string;
   IpLatitude: number;
   IpLongitude: number;
   CardFirstSix: string;
   CardLastFour: string;
   CardExpDate: string;
   CardType: string;
   CardProduct: string;
   CardCategory: string;
   EscrowAccumulationId: string;
   IssuerBankCountry: string;
   Issuer: string;
   CardTypeCode: number;
   Status: string;
   StatusCode: number;
   CultureName: string;
   Reason: string;
   CardHolderMessage: string;
   Type: number;
   Refunded: boolean;
   Name: string;
   Token: string;
   SubscriptionId: string;
   GatewayName: string;
   AndroidPay: boolean;
   WalletType: string;
   TotalFee: number;
   VatAboveTotalFee: number;
   ProcessorAndPartnerFee: number;
   VatWithinProcessorFee: number;
   IsLocalOrder: boolean;
   HideInvoiceId: boolean;
   Gateway: number;
   MasterPass: boolean;
   TransactionIsInProcess: boolean;
}

/** Refund result model */
export interface RefundModel {
   TransactionId: number;
   PaymentTransactionId: number;
   Amount: number;
   DateTime: string;
   OperationType: number;
   InvoiceId: string;
   AccountId: string;
   Email: string;
   Data: string;
   Rrn: string;
   CustomFields: unknown;
}

/** Test model */
export interface TestModel {
   Version: string;
   Time: string;
   Timezone: string;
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
     | (typeof constants.SubscriptionInterval)["Day"]
     | (typeof constants.SubscriptionInterval)["Week"]
     | (typeof constants.SubscriptionInterval)["Month"];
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
     | (typeof constants.EscrowType)["NToOne"]
     | (typeof constants.EscrowType)["OneToN"]
     | (typeof constants.EscrowType)["NToN"];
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
   currency:
     | "RUB"
     | "USD"
     | "EUR"
     | "GBP";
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
   currency: "RUB" | "USD" | "EUR" | "GBP";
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
   currency: "RUB" | "USD" | "EUR" | "GBP";
   currencyRate?: string;
   culture?: string;
   description?: string;
   email?: string | null;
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
   currency: "RUB" | "USD" | "EUR" | "GBP";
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
   Currency: "RUB" | "USD" | "EUR" | "GBP";
   Interval:
     | (typeof constants.SubscriptionInterval)["Day"]
     | (typeof constants.SubscriptionInterval)["Week"]
     | (typeof constants.SubscriptionInterval)["Month"];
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
     | (typeof constants.SubscriptionInterval)["Day"]
     | (typeof constants.SubscriptionInterval)["Week"]
     | (typeof constants.SubscriptionInterval)["Month"];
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
   Currency: "RUB" | "USD" | "EUR" | "GBP";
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

/** T-Pay */
export interface TPayLinkRequest {
   InvoiceId: string;
   Amount: number;
   Currency: "RUB" | "USD" | "EUR" | "GBP";
   Description: string;
}

/** SBP */
export interface SbpLinkRequest {
   Amount: number;
   Currency: "RUB" | "USD" | "EUR" | "GBP";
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
   Currency: "RUB" | "USD" | "EUR" | "GBP";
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
   Currency: "RUB" | "USD" | "EUR" | "GBP";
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
   currency: "RUB" | "USD" | "EUR" | "GBP";
   items: LineItem[];
   culture?: string;
   description?: string;
   receipt?: string;
   metadata?: Metadata;
}

/** Chargebacks */
export interface Chargeback {
   ChargeBackId: string;
   TransactionId: number;
   TerminalUrl: string;
   Amount: number;
   Currency: string;
   Type: string;
   Operation: string;
   Card: string;
   Gateway: string;
   Date: string;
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
   EscrowType: string;
   Transactions: PaymentModel[];
}

/** Link result */
export interface LinkResult {
   Success: boolean;
   Message: string | null;
   Model?: {
     PaymentLink: string;
   };
   ErrorCode?: number | null;
}

/** QR result */
export interface QrResult {
   Success: boolean;
   Message: string | null;
   Model?: {
     QrData: string;
   };
   ErrorCode?: number | null;
}

/** Test result */
export interface TestResult {
   Success: boolean;
   Message: string | null;
   Model?: TestModel;
   ErrorCode?: number | null;
}

/** List result */
export interface ListResult<T> {
   Success: boolean;
   Message: string | null;
   Model?: T;
   ErrorCode?: number | null;
}

/** Notification response bodies */
export interface CheckNotification {
   TransactionId: number;
   Amount: number;
   Currency: number;
   PaymentAmount: number;
   PaymentCurrency: number;
   DateTime: string;
   CardId: string;
   CardFirstSix: string;
   CardLastFour: string;
   CardType: string;
   CardExpDate: string;
   TestMode: boolean;
   OperationType: number;
   InvoiceId: string;
   AccountId: string;
   SubscriptionId: string;
   TokenRecipient: string;
   Name: string;
   Email: string;
   IpAddress: string;
   IpCountry: string;
   IpCity: string;
   IpRegion: string;
   IpLatitude: number;
   IpLongitude: number;
   CardProduct: string;
   Issuer: string;
   IssuerBankCountry: string;
   Description: string;
   PaymentMethod: string;
   Data: string;
}

export interface PayNotification {
   TransactionId: number;
   Amount: number;
   Currency: number;
   PaymentAmount: number;
   PaymentCurrency: number;
   DateTime: string;
   CardId: string;
   CardFirstSix: string;
   CardLastFour: string;
   CardType: string;
   CardExpDate: string;
   TestMode: boolean;
   OperationType: number;
   InvoiceId: string;
   AccountId: string;
   SubscriptionId: string;
   TokenRecipient: string;
   Name: string;
   Email: string;
   IpAddress: string;
   IpCountry: string;
   IpCity: string;
   IpRegion: string;
   IpLatitude: number;
   IpLongitude: number;
   CardProduct: string;
   Issuer: string;
   IssuerBankCountry: string;
   Description: string;
   PaymentMethod: string;
   Data: string;
   AuthCode: string;
   GatewayName: string;
   Token: string;
   TotalFee: number;
   CustomFields: unknown;
   VatAboveTotalFee: number;
   ProcessorAndPartnerFee: number;
   VatWithinProcessorFee: number;
   Rrn: string;
}

export interface FailNotification {
   TransactionId: number;
   Amount: number;
   Currency: number;
   PaymentAmount: number;
   PaymentCurrency: number;
   DateTime: string;
   CardId: string;
   CardFirstSix: string;
   CardLastFour: string;
   CardType: string;
   CardExpDate: string;
   TestMode: boolean;
   OperationType: number;
   InvoiceId: string;
   AccountId: string;
   SubscriptionId: string;
   TokenRecipient: string;
   Name: string;
   Email: string;
   IpAddress: string;
   IpCountry: string;
   IpCity: string;
   IpRegion: string;
   IpLatitude: number;
   IpLongitude: number;
   CardProduct: string;
   Issuer: string;
   IssuerBankCountry: string;
   Description: string;
   PaymentMethod: string;
   Data: string;
   PaymentMethod: string;
   CustomFields: unknown;
   Reason: string;
   ReasonCode: number;
   Rrn: string;
}

export interface RefundNotification {
   TransactionId: number;
   PaymentTransactionId: number;
   Amount: number;
   DateTime: string;
   OperationType: number;
   InvoiceId: string;
   AccountId: string;
   Email: string;
   Data: string;
   Rrn: string;
   CustomFields: unknown;
}

export interface CancelNotification {
   TransactionId: number;
   Amount: number;
   DateTime: string;
   InvoiceId: string;
   AccountId: string;
   Email: string;
   Data: string;
   Rrn: string;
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
   type: "error";
   status: "error";
   code: number;
   message: string;
}
