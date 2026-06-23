import type { CartItem, Product } from '../types';
export const calculateTotals = (items: CartItem[], products: Product[]) => {
  return items.reduce((acc, item) => {
    const p = products?.find(prod => prod.id === item.productId);
    if (!p) return acc;
    acc.subtotal += (p.compareAtPrice || p.price) * item.quantity;
    acc.total += p.price * item.quantity;
    return acc;
  }, { subtotal: 0, total: 0 });
};
