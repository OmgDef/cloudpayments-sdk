/** Currency codes supported by CloudPayments */
export const CurrencyCode = {
  RUB: 'RUB',
  USD: 'USD',
  EUR: 'EUR',
  GBP: 'GBP',
} as const;

/** Payment schema types */
export const PaymentSchema = {
  Single: 'Single',
  Dual: 'Dual',
} as const;

/** Subscription intervals */
export const SubscriptionInterval = {
  Day: 'Day',
  Week: 'Week',
  Month: 'Month',
} as const;

/** Escrow types */
export const EscrowType = {
  NToOne: 'NToOne',
  OneToN: 'OneToN',
  NToN: 'NToN',
} as const;

/** Payment methods that can be restricted */
export const PaymentMethod = {
  Card: 'Card',
  TinkoffPay: 'TinkoffPay',
  Sbp: 'Sbp',
  MirPay: 'MirPay',
  Dolyame: 'Dolyame',
  SberPay: 'SberPay',
  ForeignCard: 'ForeignCard',
  TcsInstallment: 'TcsInstallment',
} as const;

/** Email behavior in widget */
export const EmailBehavior = {
  Required: 'Required',
  Hidden: 'Hidden',
  Optional: 'Optional',
} as const;

/** Widget skin styles */
export const Skin = {
  Classic: 'classic',
  Modern: 'modern',
} as const;

/** Culture codes */
export const Culture = {
  RuRu: 'ru-RU',
  EnUs: 'en-US',
  EnEn: 'en-EN',
} as const;

/** Operation types */
export const OperationType = {
  Payment: 0,
  Refund: 1,
  CardPayout: 2,
  Authorisation: 3,
} as const;

/** Taxation system codes */
export const TaxationSystem = {
  Osnp: 0,
  Uslon: 1,
  Usvd: 2,
  Envd: 3,
  Enov: 4,
  General: 5,
} as const;

/** Supported cultures */
export const SupportedCultures = [
  'ru-RU',
  'en-US',
  'en-EN',
  'ca-ES',
  'da-DK',
  'de-DE',
  'el-GR',
  'es-ES',
  'fr-FR',
  'hu-HU',
  'it-IT',
  'nl-BE',
  'nl-NL',
  'pt-BR',
  'pt-PT',
  'pl-PL',
  'lv-LV',
  'ro-RO',
  'ru-RU',
  'en-AU',
  'bg-BG',
  'sl-SI',
  'sr-RS',
  'tr-TR',
  'uk-UA',
  'es-UK',
  'fr-BE',
  'fr-CA',
  'lt-LT',
  'es-SC',
  'he-IL',
  'zh-CN',
  'es-CO',
  'es-MX',
  'en-IE',
] as const;

/** HTTP methods */
export const HttpMethod = {
  Get: 'GET',
  Post: 'POST',
} as const;

/** Notification types */
export const NotificationType = {
  Check: 'Check',
  Pay: 'Pay',
  Fail: 'Fail',
  Confirm: 'Confirm',
  Refund: 'Refund',
  Recurrent: 'Recurrent',
  Cancel: 'Cancel',
} as const;

/** Transaction statuses */
export const TransactionStatus = {
  Authorized: 'Authorized',
  Completed: 'Completed',
  Cancelled: 'Cancelled',
  Declined: 'Declined',
} as const;

/** Subscription statuses */
export const SubscriptionStatus = {
  Active: 'Active',
  Cancelled: 'Cancelled',
  Suspended: 'Suspended',
} as const;

/** Device types */
export const DeviceType = {
  MobileApp: 'mobile',
  DesktopWeb: 'desktop',
  Mobile: 'mobile',
} as const;

/** Card types */
export const CardType = {
  Visa: 'Visa',
  MasterCard: 'MasterCard',
  Maestro: 'Maestro',
  Mir: 'Mir',
} as const;
