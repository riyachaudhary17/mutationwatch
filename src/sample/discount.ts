export const isDiscountEligible = (amount: number): boolean => {
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount < 0) {
    throw new Error('Invalid amount');
  }
  return amount >= 1000;
};

export const calculateDiscount = (amount: number): number => {
  if (typeof amount !== 'number' || !Number.isFinite(amount) || amount < 0) {
    throw new Error('Invalid amount');
  }
  let discount = 0;
  if (amount >= 5000) {
    discount = 0.20;
  } else if (amount >= 1000) {
    discount = 0.10;
  }
  return Math.round(amount * discount * 100) / 100;
};
