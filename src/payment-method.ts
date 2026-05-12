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

export type PaymentMethod = (typeof PaymentMethod)[keyof typeof PaymentMethod];
