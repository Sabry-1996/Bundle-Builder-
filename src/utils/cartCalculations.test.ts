import { describe, expect, it } from 'vitest';
import type { Product } from '../types';
import { calculateTotals } from './cartCalculations';

const product = (id: string, price: number, compareAtPrice?: number): Product => ({
  id, title: id, description: '', learnMoreUrl: '', price, compareAtPrice, image: '', variants: []
});

describe('calculateTotals', () => {
  it('adds the price and the compare-at price by quantity', () => {
    const products = [product('camera', 20, 30), product('sensor', 10)];
    const items = [{ productId: 'camera', quantity: 2 }, { productId: 'sensor', quantity: 1 }];
    expect(calculateTotals(items, products)).toEqual({ subtotal: 70, total: 50 });
  });

  it('ignores products that are not in the catalogue', () => {
    expect(calculateTotals([{ productId: 'gone', quantity: 3 }], [])).toEqual({ subtotal: 0, total: 0 });
  });
});
