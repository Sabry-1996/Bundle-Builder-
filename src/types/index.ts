export interface Variant {
  id: string;
  name: string;
  color: string;
  image: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  learnMoreUrl: string;
  price: number;
  compareAtPrice?: number | null;
  discount?: string | null;
  image: string;
  variants: Variant[];
}

export interface Step {
  id: string;
  title: string;
  icon: string;
  products: Product[];
}

export interface CartItem {
  productId: string;
  variantId?: string;
  quantity: number;
}