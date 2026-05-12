/** Payment methods that can be restricted */
export const PaymentMethods = {
  Card: 'Card',
  TinkoffPay: 'TinkoffPay',
  Sbp: 'Sbp',
  MirPay: 'MirPay',
  Dolyame: 'Dolyame',
  SberPay: 'SberPay',
  ForeignCard: 'ForeignCard',
  TcsInstallment: 'TcsInstallment',
} as const;

export type PaymentMethod = (typeof PaymentMethods)[keyof typeof PaymentMethods];

/** @deprecated Use PaymentMethods instead */
export const PaymentMethodsDeprecated = PaymentMethods;
