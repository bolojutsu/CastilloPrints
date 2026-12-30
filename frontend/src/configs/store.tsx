import {
    createContext,
    useCallback,
    useContext,
    useEffect,
    useMemo,
    useRef,
    useState,
    type ReactNode,
  } from "react";
  import { CATALOG, FREE_SHIPPING_THRESHHOLD, SHIPPING_FLAT } from "./catalog";
  import type { AuthMode, CartEntry, CartLine, Product, Toast, ToastTone } from "./types";
  
  const STORAGE_KEY = "castillo.cart.v2";
  const ROUTES = new Set(["/", "/shop", "/custom", "/studio", "/contact"]);
  
  /* ------------------------------------------------------------------ routing */
  
  function readHash(): string {
    const raw = window.location.hash.replace(/^#/, "");
    if (!raw) return "/";
    return raw.startsWith("/") ? raw : `/${raw}`;
  }
  
  function normalizeRoute(to: string): string {
    const [rawPath, query] = to.split("?");
    const path = rawPath && ROUTES.has(rawPath) ? rawPath : "/";
    return query ? `${path}?${query}` : path;
  }
  
  /* --------------------------------------------------------------- app state */
  
  interface AppState {
    route: string;
    path: string;
    params: URLSearchParams;
    navigate: (to: string) => void;
  
    lines: CartLine[];
    entries: CartEntry[];
    count: number;
    subtotal: number;
    shipping: number;
    total: number;
    shippingRemaining: number;
    addToCart: (product: Product, color: string, qty?: number) => void;
    setQty: (productId: string, color: string, qty: number) => void;
    removeLine: (productId: string, color: string) => void;
    clearCart: () => void;
  
    cartOpen: boolean;
    openCart: () => void;
    closeCart: () => void;
  
    quickView: Product | null;
    openQuickView: (product: Product) => void;
    closeQuickView: () => void;
  
    authOpen: boolean;
    authMode: AuthMode;
    openAuth: (mode?: AuthMode) => void;
    closeAuth: () => void;
  
    toasts: Toast[];
    notify: (message: string, tone?: ToastTone) => void;
    dismissToast: (id: number) => void;
  }
  
  const AppContext = createContext<AppState | null>(null);
  
  const lineKey = (productId: string, color: string) => `${productId}::${color}`;
  
  function readStoredCart(): CartLine[] {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed: unknown = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.flatMap((item) => {
        if (typeof item !== "object" || item === null) return [];
        const { productId, color, qty } = item as Partial<CartLine>;
        const product = CATALOG.find((entry) => entry.id === productId);
        if (!product || typeof color !== "string") return [];
        const safeColor = product.colors.some((c) => c.name === color)
          ? color
          : product.colors[0].name;
        const safeQty = Math.min(10, Math.max(1, Math.round(Number(qty) || 1)));
        return [{ productId: product.id, color: safeColor, qty: safeQty }];
      });
    } catch {
      return [];
    }
  }
  
  export function AppProvider({ children }: { children: ReactNode }) {
    const [route, setRoute] = useState<string>(() => normalizeRoute(readHash()));
    const [lines, setLines] = useState<CartLine[]>(() => readStoredCart());
    const [cartOpen, setCartOpen] = useState(false);
    const [quickView, setQuickView] = useState<Product | null>(null);
    const [authOpen, setAuthOpen] = useState(false);
    const [authMode, setAuthMode] = useState<AuthMode>("signin");
    const [toasts, setToasts] = useState<Toast[]>([]);
    const toastId = useRef(0);
  
    const path = route.split("?")[0];
    const params = useMemo(() => new URLSearchParams(route.split("?")[1] ?? ""), [route]);
  
    /* routing ------------------------------------------------------------- */
    useEffect(() => {
      const onHashChange = () => setRoute(normalizeRoute(readHash()));
      window.addEventListener("hashchange", onHashChange);
      return () => window.removeEventListener("hashchange", onHashChange);
    }, []);
  
    const navigate = useCallback((to: string) => {
      const next = normalizeRoute(to);
      if (normalizeRoute(readHash()) === next) {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        return;
      }
      window.location.hash = next;
    }, []);
  
    useEffect(() => {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [path]);
  
    /* cart ---------------------------------------------------------------- */
    useEffect(() => {
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
      } catch {
        /* storage unavailable — cart still works for this session */
      }
    }, [lines]);
  
    const notify = useCallback((message: string, tone: ToastTone = "default") => {
      toastId.current += 1;
      const id = toastId.current;
      setToasts((current) => [...current.slice(-1), { id, message, tone }]);
      window.setTimeout(() => {
        setToasts((current) => current.filter((toast) => toast.id !== id));
      }, 3400);
    }, []);
  
    const dismissToast = useCallback((id: number) => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
    }, []);
  
    const addToCart = useCallback(
      (product: Product, color: string, qty = 1) => {
        setLines((current) => {
          const key = lineKey(product.id, color);
          const existing = current.find((line) => lineKey(line.productId, line.color) === key);
          if (existing) {
            return current.map((line) =>
              lineKey(line.productId, line.color) === key
                ? { ...line, qty: Math.min(10, line.qty + qty) }
                : line
            );
          }
          return [...current, { productId: product.id, color, qty }];
        });
        notify(`${product.name} added to your cart`, "success");
      },
      [notify]
    );
  
    const setQty = useCallback((productId: string, color: string, qty: number) => {
      setLines((current) =>
        qty <= 0
          ? current.filter((line) => lineKey(line.productId, line.color) !== lineKey(productId, color))
          : current.map((line) =>
              lineKey(line.productId, line.color) === lineKey(productId, color)
                ? { ...line, qty: Math.min(10, qty) }
                : line
            )
      );
    }, []);
  
    const removeLine = useCallback((productId: string, color: string) => {
      setLines((current) =>
        current.filter((line) => lineKey(line.productId, line.color) !== lineKey(productId, color))
      );
    }, []);
  
    const clearCart = useCallback(() => setLines([]), []);
  
    const entries = useMemo<CartEntry[]>(
      () =>
        lines.flatMap((line) => {
          const product = CATALOG.find((item) => item.id === line.productId);
          return product ? [{ ...line, product, lineTotal: product.price * line.qty }] : [];
        }),
      [lines]
    );
  
    const count = useMemo(() => lines.reduce((total, line) => total + line.qty, 0), [lines]);
    const subtotal = useMemo(
      () => entries.reduce((total, entry) => total + entry.lineTotal, 0),
      [entries]
    );
    const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHHOLD ? 0 : SHIPPING_FLAT;
    const total = subtotal + shipping;
    const shippingRemaining = Math.max(0, FREE_SHIPPING_THRESHHOLD - subtotal);
  
    /* overlays ------------------------------------------------------------ */
    const overlayOpen = cartOpen || quickView !== null || authOpen;
  
    useEffect(() => {
      if (!overlayOpen) return;
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }, [overlayOpen]);
  
    useEffect(() => {
      if (!overlayOpen) return;
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key !== "Escape") return;
        setCartOpen(false);
        setQuickView(null);
        setAuthOpen(false);
      };
      window.addEventListener("keydown", onKeyDown);
      return () => window.removeEventListener("keydown", onKeyDown);
    }, [overlayOpen]);
  
    const value = useMemo<AppState>(
      () => ({
        route,
        path,
        params,
        navigate,
        lines,
        entries,
        count,
        subtotal,
        shipping,
        total,
        shippingRemaining,
        addToCart,
        setQty,
        removeLine,
        clearCart,
        cartOpen,
        openCart: () => setCartOpen(true),
        closeCart: () => setCartOpen(false),
        quickView,
        openQuickView: (product: Product) => setQuickView(product),
        closeQuickView: () => setQuickView(null),
        authOpen,
        authMode,
        openAuth: (mode: AuthMode = "signin") => {
          setAuthMode(mode);
          setAuthOpen(true);
        },
        closeAuth: () => setAuthOpen(false),
        toasts,
        notify,
        dismissToast,
      }),
      [
        route,
        path,
        params,
        navigate,
        lines,
        entries,
        count,
        subtotal,
        shipping,
        total,
        shippingRemaining,
        addToCart,
        setQty,
        removeLine,
        clearCart,
        cartOpen,
        quickView,
        authOpen,
        authMode,
        toasts,
        notify,
        dismissToast,
      ]
    );
  
    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
  }
  
  export function useApp(): AppState {
    const context = useContext(AppContext);
    if (!context) throw new Error("useApp must be used inside <AppProvider>");
    return context;
}