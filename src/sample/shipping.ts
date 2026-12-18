export type ShippingType = 'standard' | 'express';

export const calculateShipping = (amount: number, type: ShippingType): number => {
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount < 0) {
    throw new Error('Invalid amount');
  }
  if (type === 'express') {
    return 250;
  }
  if (type === 'standard') {
    return amount >= 2000 ? 0 : 100;
  }
  throw new Error('Unsupported shipping type');
};
