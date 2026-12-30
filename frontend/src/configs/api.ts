/**
 * Thin bridge between the React frontend and the Flask backend.
 *
 * Every function resolves with { data, source } and never throws: if the API is
 * unreachable (local dev without the Flask server, for example) we fall back to
 * the local catalog so the UI stays fully explorable.
 *
 * Expected Flask routes:
 *   GET  /api/products
 *   POST /api/orders
 *   POST /api/custom-orders
 *   POST /api/contact
 *   POST /api/newsletter
 *   POST /api/auth/login
 *   POST /api/auth/register
 */

import { CATALOG } from "./catalog";
import type {
  ApiReference,
  ApiResult,
  AuthPayload,
  ContactPayload,
  CustomOrderPayload,
  OrderPayload,
  Product,
} from "./types";

const env = (import.meta as ImportMeta & { env?: Record<string, string | undefined> }).env ?? {};

export const API_BASE = (env.VITE_API_URL ?? "/api").replace(/\/+$/, "");

const reference = () =>
  `CP-${Date.now().toString(36).slice(-5).toUpperCase()}${Math.floor(Math.random() * 90 + 10)}`;

async function request<T>(
  path: string,
  init: RequestInit,
  fallback: () => T
): Promise<ApiResult<T>> {
  try {
    const response = await fetch(`${API_BASE}${path}`, {
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      ...init,
    });
    if (!response.ok) throw new Error(`Request to ${path} failed (${response.status})`);
    const data = (await response.json()) as T;
    return { data, source: "api" };
  } catch (error) {
    if (env.DEV) console.info(`[castillo] ${path} unreachable, using local fallback.`, error);
    return { data: fallback(), source: "local" };
  }
}

const post = (body: unknown): RequestInit => ({ method: "POST", body: JSON.stringify(body) });

export const api = {
  /** Catalog for the shop + homepage grids. */
  getProducts: () => request<Product[]>("/products", { method: "GET" }, () => CATALOG),

  /** Checkout: send the cart to Flask, which creates the order + payment intent. */
  createOrder: (payload: OrderPayload) =>
    request<ApiReference>("/orders", post(payload), () => ({
      id: reference(),
      status: "received",
    })),

  /** Custom order brief from the "Request a quote" form. */
  submitCustomOrder: (payload: CustomOrderPayload) =>
    request<ApiReference>("/custom-orders", post(payload), () => ({
      id: reference(),
      status: "received",
    })),

  /** Contact form. */
  sendMessage: (payload: ContactPayload) =>
    request<ApiReference>("/contact", post(payload), () => ({
      id: reference(),
      status: "received",
    })),

  /** Footer newsletter. */
  subscribe: (email: string) =>
    request<{ ok: boolean }>("/newsletter", post({ email }), () => ({ ok: true })),

  /** Auth modal — swap the fallback for real session cookies when the API is live. */
  authenticate: (mode: "signin" | "signup", payload: AuthPayload) =>
    request<{ token: string; user: { name: string; email: string } }>(
      mode === "signin" ? "/auth/login" : "/auth/register",
      post(payload),
      () => ({
        token: "demo-session",
        user: { name: payload.name?.trim() || payload.email.split("@")[0], email: payload.email },
      })
    ),
};
