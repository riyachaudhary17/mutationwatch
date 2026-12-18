import { calculateDiscount } from './discount.js';
import { calculateShipping, ShippingType } from './shipping.js';

export interface OrderSummary {
  subtotal: number;
  discount: number;
  shipping: number;
  total: number;
}

export const processOrder = (quantity: number, unitPrice: number, shippingType: ShippingType): OrderSummary => {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error('Invalid quantity');
  }
  if (typeof unitPrice !== 'number' || !Number.isFinite(unitPrice) || unitPrice <= 0) {
    throw new Error('Invalid unit price');
  }

  const subtotal = quantity * unitPrice;
  const discount = calculateDiscount(subtotal);
  const discountedSubtotal = subtotal - discount;
  const shipping = calculateShipping(discountedSubtotal, shippingType);
  const total = discountedSubtotal + shipping;

  return {
    subtotal: Math.round(subtotal * 100) / 100,
    discount,
    shipping,
    total: Math.round(total * 100) / 100
  };
};
