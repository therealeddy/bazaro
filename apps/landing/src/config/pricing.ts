import type { Messages } from '../i18n';

export type PlanId = keyof Messages['Pricing']['plans'];

export const PLANS: PlanId[] = ['free', 'pro', 'business'];

export const PRICE_CURRENCY = 'BRL';

export const planPrices: Record<PlanId, number> = {
  free: 0,
  pro: 49,
  business: 149,
};
