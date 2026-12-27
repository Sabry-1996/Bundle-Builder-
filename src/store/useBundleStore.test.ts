// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { parseSavedItems, useBundleStore } from './useBundleStore';

describe('useBundleStore', () => {
  beforeEach(() => {
    localStorage.clear();
    useBundleStore.setState({ items: [] });
  });

  it('keeps each variant as its own line', () => {
    const { updateQuantity } = useBundleStore.getState();
    updateQuantity('camera', 1, 'red');
    updateQuantity('camera', 2, 'blue');
    expect(useBundleStore.getState().items).toEqual([
      { productId: 'camera', variantId: 'red', quantity: 1 },
      { productId: 'camera', variantId: 'blue', quantity: 2 }
    ]);
  });

  it('changes a quantity without moving the line', () => {
    const { updateQuantity } = useBundleStore.getState();
    updateQuantity('camera', 1);
    updateQuantity('sensor', 1);
    updateQuantity('camera', 5);
    expect(useBundleStore.getState().items.map(i => [i.productId, i.quantity])).toEqual([['camera', 5], ['sensor', 1]]);
  });

  it('removes a line at quantity 0', () => {
    const { updateQuantity } = useBundleStore.getState();
    updateQuantity('camera', 1);
    updateQuantity('camera', 0);
    expect(useBundleStore.getState().items).toEqual([]);
  });

  it('saves and reads back the system', () => {
    useBundleStore.getState().updateQuantity('camera', 3);
    expect(useBundleStore.getState().saveSystem()).toBe(true);
    expect(parseSavedItems(localStorage.getItem('saved-system'))).toEqual(useBundleStore.getState().items);
  });

  it('falls back to the default system when saved data is damaged', () => {
    expect(parseSavedItems('{not json')).toEqual(parseSavedItems(null));
    expect(parseSavedItems('[{"productId":1}]')).toEqual(parseSavedItems(null));
  });
});
