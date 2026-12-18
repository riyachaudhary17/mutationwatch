import { describe, it, expect } from 'vitest';
import { calculateShipping } from '../../src/sample/shipping.js';

describe('Shipping Module', () => {
  it('should calculate standard shipping', () => {
    expect(calculateShipping(1000, 'standard')).toBe(100);
    expect(calculateShipping(2000, 'standard')).toBe(0);
  });

  it('should calculate express shipping', () => {
    expect(calculateShipping(100, 'express')).toBe(250);
  });

  it('should throw on invalid input', () => {
    expect(() => calculateShipping(-10, 'standard')).toThrow();
  });
});
