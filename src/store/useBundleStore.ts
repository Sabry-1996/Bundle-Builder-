import { create } from 'zustand';
import type { CartItem } from '../types';

interface BundleState {
  items: CartItem[];
  updateQuantity: (productId: string, quantity: number, variantId?: string) => void;
  saveSystem: () => void;
}

const saved = localStorage.getItem('saved-system');
const initialItems = saved ? JSON.parse(saved) : [
  // pre-populated sensors, accessory, and plan as per requirement: "Seed the initial state so the app loads looking exactly like the design"
  { productId: 'sense-hub', quantity: 1, variantId: '' },
  { productId: 'sense-motion', quantity: 2, variantId: '' },
  { productId: 'microsd-256', quantity: 2, variantId: '' },
  { productId: 'cam-plus-annual', quantity: 1, variantId: '' }
];

export const useBundleStore = create<BundleState>()((set, get) => ({
  items: initialItems,
  updateQuantity: (pId, q, vId) => set((state) => ({
    items: [
      ...state.items.filter(i => !(i.productId === pId && i.variantId === (vId || ''))),
      ...(q > 0 ? [{ productId: pId, variantId: vId || '', quantity: q }] : [])
    ]
  })),
  saveSystem: () => {
    localStorage.setItem('saved-system', JSON.stringify(get().items));
    alert('System saved for later!');
  }
}));
