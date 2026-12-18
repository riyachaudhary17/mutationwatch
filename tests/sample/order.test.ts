import { describe, it, expect } from 'vitest';
import { processOrder } from '../../src/sample/order.js';

describe('Order Module', () => {
  it('should process a valid order', () => {
    const summary = processOrder(2, 600, 'standard');
    expect(summary.subtotal).toBe(1200);
    expect(summary.discount).toBe(120);
    expect(summary.shipping).toBe(100);
    expect(summary.total).toBe(1180);
  });

  it('should process another valid order', () => {
    const summary = processOrder(1, 400, 'standard');
    expect(summary.subtotal).toBe(400);
    expect(summary.discount).toBe(0);
    expect(summary.shipping).toBe(100);
    expect(summary.total).toBe(500);
  });

  it('should process express order', () => {
    const summary = processOrder(1, 100, 'express');
    expect(summary.total).toBe(350);
  });

  it('should validate quantity', () => {
    expect(() => processOrder(0, 100, 'standard')).toThrow();
    expect(() => processOrder(-1, 100, 'standard')).toThrow();
  });

  it('should validate unit price', () => {
    expect(() => processOrder(1, -100, 'standard')).toThrow();
  });
});
