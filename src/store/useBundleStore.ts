import { create } from 'zustand';
import type { CartItem } from '../types';

const STORAGE_KEY = 'saved-system';

interface BundleState {
  items: CartItem[];
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  /** Returns false when the browser refuses to store the system. */
  saveSystem: () => boolean;
}

// The first load shows the review panel filled in, as in the design.
const DEFAULT_ITEMS: CartItem[] = [
  { productId: 'sense-hub', quantity: 1, variantId: '' },
  { productId: 'sense-motion', quantity: 2, variantId: '' },
  { productId: 'microsd-256', quantity: 2, variantId: '' },
  { productId: 'cam-plus-annual', quantity: 1, variantId: '' }
];

const isCartItem = (value: unknown): value is CartItem => {
  if (typeof value !== 'object' || value === null) return false;
  const item = value as Record<string, unknown>;
  return typeof item.productId === 'string'
    && typeof item.quantity === 'number'
    && (item.variantId === undefined || typeof item.variantId === 'string');
};

/** Missing or damaged saved data falls back to the default system. */
export const parseSavedItems = (saved: string | null): CartItem[] => {
  if (!saved) return DEFAULT_ITEMS;
  try {
    const parsed: unknown = JSON.parse(saved);
    return Array.isArray(parsed) && parsed.every(isCartItem) ? parsed : DEFAULT_ITEMS;
  } catch {
    return DEFAULT_ITEMS;
  }
};

const readSavedItems = (): CartItem[] => {
  try {
    return parseSavedItems(localStorage.getItem(STORAGE_KEY));
  } catch {
    return DEFAULT_ITEMS;
  }
};

export const useBundleStore = create<BundleState>()((set, get) => ({
  items: readSavedItems(),
  updateQuantity: (productId, quantity, variantId = '') => set((state) => {
    const isSame = (item: CartItem) => item.productId === productId && (item.variantId ?? '') === variantId;
    if (quantity <= 0) return { items: state.items.filter(item => !isSame(item)) };
    if (!state.items.some(isSame)) return { items: [...state.items, { productId, variantId, quantity }] };
    return { items: state.items.map(item => (isSame(item) ? { ...item, quantity } : item)) };
  }),
  saveSystem: () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(get().items));
      return true;
    } catch {
      return false;
    }
  }
}));
