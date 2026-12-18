import { describe, it, expect } from 'vitest';
import { isDiscountEligible, calculateDiscount } from '../../src/sample/discount.js';

describe('Discount Module', () => {
  it('should identify discount eligibility (excluding boundary 1000)', () => {
    expect(isDiscountEligible(500)).toBe(false);
    expect(isDiscountEligible(999)).toBe(false);
    expect(isDiscountEligible(1001)).toBe(true);
    expect(isDiscountEligible(5000)).toBe(true);
  });

  it('should calculate discount correctly', () => {
    expect(calculateDiscount(500)).toBe(0);
    expect(calculateDiscount(1500)).toBe(150); // 10%
    expect(calculateDiscount(5000)).toBe(1000); // 20%
  });

  it('should throw on invalid input', () => {
    expect(() => calculateDiscount(-10)).toThrow();
  });
});
