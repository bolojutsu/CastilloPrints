/**
 * Shared types for the Castillo Prints frontend.
 * Anything that crosses the boundary between the React app and the Flask API
 * is described here so both sides can be kept in sync.
 */

export type CategoryId = "desk" | "home" | "gifts";

export interface Category {
  id: CategoryId;
  name: string;
  short: string;
  blurb: string;
}

export interface ProductColor {
  /** Filament name shown to the customer. */
  name: string;
  /** Swatch colour used in the UI. */
  hex: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: CategoryId;
  price: number;
  compareAt?: number;
  tagline: string;
  description: string;
  image: string;
  colors: ProductColor[];
  badge?: string;
  rating: number;
  reviews: number;
  leadTime: string;
  size: string;
  materials: string[];
}

export interface CartLine {
  productId: string;
  color: string;
  qty: number;
}

export interface CartEntry extends CartLine {
  product: Product;
  lineTotal: number;
}

export interface CustomOrderPayload {
  name: string;
  email: string;
  idea: string;
  quantity: number;
  colors: string;
  deadline: string;
  budget: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface OrderPayload {
  lines: CartLine[];
  email?: string;
  note?: string;
  subtotal: number;
}

export interface AuthPayload {
  name?: string;
  email: string;
  password: string;
}

/** Every API call resolves with this wrapper. `source` tells you whether the
 *  Flask backend answered or the offline demo fallback was used. */
export interface ApiResult<T> {
  data: T;
  source: "api" | "local";
}

export interface ApiReference {
  id: string;
  status: string;
}

export type ToastTone = "default" | "success";

export interface Toast {
  id: number;
  message: string;
  tone: ToastTone;
}

export type AuthMode = "signin" | "signup";