import { useEffect, useRef, useState, type FormEvent } from "react";
import { api } from "../configs/api";
import { categoryName, money , FREE_SHIPPING_THRESHHOLD} from "../configs/catalog";
import { useApp } from "../configs/store";
import { Icon, Stars } from "./ui";

/* -------------------------------------------------------------- cart drawer */

export function CartDrawer() {
  const {
    cartOpen,
    closeCart,
    openQuickView,
    entries,
    count,
    subtotal,
    shipping,
    total,
    shippingRemaining,
    setQty,
    removeLine,
    clearCart,
    notify,
  } = useApp();
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");
  const [reference, setReference] = useState("");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!cartOpen) {
      setStatus("idle");
      setReference("");
      return;
    }
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => window.clearTimeout(timer);
  }, [cartOpen]);

  if (!cartOpen) return null;

  const checkout = async () => {
    setStatus("sending");
    const { data } = await api.createOrder({
      lines: entries.map(({ productId, color, qty }) => ({ productId, color, qty })),
      subtotal,
    });
    setReference(data.id);
    setStatus("done");
    clearCart();
    notify("Order received — a confirmation is on its way", "success");
  };

  const progress = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHHOLD) * 100));

  return (
    <div className="overlay overlay--drawer">
      <button
        type="button"
        className="overlay__scrim"
        onClick={closeCart}
        aria-label="Close cart"
        tabIndex={-1}
      />
      <aside className="drawer" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <header className="drawer__head">
          <div>
            <h2 id="cart-title">Your cart</h2>
            <span className="drawer__count">
              {count} {count === 1 ? "piece" : "pieces"} · made to order
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="icon-btn"
            onClick={closeCart}
            aria-label="Close cart"
          >
            <Icon name="close" size={20} />
          </button>
        </header>

        {status === "done" ? (
          <div className="drawer-success" role="status">
            <span className="success__ico" aria-hidden="true">
              <Icon name="check" size={26} strokeWidth={2.2} />
            </span>
            <h3>Order received</h3>
            <p>
              Reference <strong>{reference}</strong>. We&rsquo;ve sent a confirmation email and your
              print goes on the bed today.
            </p>
            <button type="button" className="btn btn--primary" onClick={closeCart}>
              Continue browsing
            </button>
          </div>
        ) : (
          <>
            {entries.length > 0 ? (
              <div className="drawer__ship">
                <p>
                  {shippingRemaining > 0 ? (
                    <>
                      You&rsquo;re <strong>{money(shippingRemaining)}</strong> away from free US
                      shipping.
                    </>
                  ) : (
                    <>
                      <Icon name="truck" size={15} /> Free US shipping unlocked.
                    </>
                  )}
                </p>
                <span className="drawer__track" aria-hidden="true">
                  <i style={{ width: `${progress}%` }} />
                </span>
              </div>
            ) : null}

            <div className="drawer__body">
              {entries.length === 0 ? (
                <div className="drawer-empty">
                  <span className="drawer-empty__ico" aria-hidden="true">
                    <Icon name="cart" size={26} />
                  </span>
                  <h3>Your cart is still warming up</h3>
                  <p>Have a look at the collection — most pieces ship within a week.</p>
                  <a className="btn btn--primary" href="#/shop" onClick={closeCart}>
                    Browse the collection
                  </a>
                </div>
              ) : (
                <ul className="cart-lines">
                  {entries.map((line) => {
                    const hex =
                      line.product.colors.find((color) => color.name === line.color)?.hex ?? "#ccc";
                    return (
                      <li className="cart-line" key={`${line.productId}-${line.color}`}>
                        <img
                          src={line.product.image}
                          alt={line.product.name}
                          width={88}
                          height={88}
                          loading="lazy"
                        />
                        <div className="cart-line__info">
                          <button
                            type="button"
                            className="cart-line__name"
                            onClick={() => {
                              closeCart();
                              openQuickView(line.product);
                            }}
                          >
                            {line.product.name}
                          </button>
                          <span className="cart-line__color">
                            <i style={{ background: hex }} aria-hidden="true" />
                            {line.color}
                          </span>
                          <div className="cart-line__controls">
                            <div
                              className="qty"
                              role="group"
                              aria-label={`Quantity for ${line.product.name}`}
                            >
                              <button
                                type="button"
                                onClick={() => setQty(line.productId, line.color, line.qty - 1)}
                                aria-label="Decrease quantity"
                              >
                                <Icon name="minus" size={14} />
                              </button>
                              <span>{line.qty}</span>
                              <button
                                type="button"
                                onClick={() => setQty(line.productId, line.color, line.qty + 1)}
                                aria-label="Increase quantity"
                              >
                                <Icon name="plus" size={14} />
                              </button>
                            </div>
                            <span className="cart-line__price">{money(line.lineTotal)}</span>
                            <button
                              type="button"
                              className="cart-line__remove"
                              onClick={() => removeLine(line.productId, line.color)}
                              aria-label={`Remove ${line.product.name} from cart`}
                            >
                              <Icon name="trash" size={16} />
                            </button>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {entries.length > 0 ? (
              <footer className="drawer__foot">
                <dl className="totals">
                  <div>
                    <dt>Subtotal</dt>
                    <dd>{money(subtotal)}</dd>
                  </div>
                  <div>
                    <dt>Shipping</dt>
                    <dd>{shipping === 0 ? "Free" : money(shipping)}</dd>
                  </div>
                  <div className="totals__row--total">
                    <dt>Total</dt>
                    <dd>{money(total)}</dd>
                  </div>
                </dl>
                <button
                  type="button"
                  className="btn btn--primary btn--lg btn--block"
                  onClick={checkout}
                  disabled={status === "sending"}
                >
                  {status === "sending" ? "Sending order…" : "Checkout"}
                  {status === "sending" ? null : <Icon name="arrowRight" size={18} />}
                </button>
                <span className="drawer__note">
                  <Icon name="lock" size={14} /> Secure checkout · 30-day print guarantee
                </span>
              </footer>
            ) : null}
          </>
        )}
      </aside>
    </div>
  );
}

/* --------------------------------------------------------------- quick view */

export function QuickView() {
  const { quickView: product, closeQuickView, addToCart, openCart } = useApp();
  const [color, setColor] = useState("");
  const [qty, setQty] = useState(1);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!product) return;
    setColor(product.colors[0].name);
    setQty(1);
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => window.clearTimeout(timer);
  }, [product]);

  if (!product) return null;

  return (
    <div className="overlay overlay--center">
      <button
        type="button"
        className="overlay__scrim"
        onClick={closeQuickView}
        aria-label="Close product details"
        tabIndex={-1}
      />
      <div className="modal quick" role="dialog" aria-modal="true" aria-labelledby="quick-title">
        <button
          ref={closeRef}
          type="button"
          className="icon-btn quick__close"
          onClick={closeQuickView}
          aria-label="Close product details"
        >
          <Icon name="close" size={20} />
        </button>

        <div className="quick__media">
          <img src={product.image} alt={product.name} width={760} height={760} />
          {product.badge ? <span className="product__badge">{product.badge}</span> : null}
        </div>

        <div className="quick__body">
          <span className="quick__cat">{categoryName(product.category)}</span>
          <h2 id="quick-title" className="quick__title">
            {product.name}
          </h2>
          <div className="quick__rating">
            <Stars value={product.rating} size={14} />
            <span>
              {product.rating.toFixed(1)} · {product.reviews} reviews
            </span>
          </div>
          <p className="quick__price">
            {money(product.price)}
            {product.compareAt ? <s>{money(product.compareAt)}</s> : null}
          </p>
          <p className="quick__desc">{product.description}</p>

          <div className="quick__group">
            <span className="quick__label">
              Filament — <strong>{color}</strong>
            </span>
            <div className="swatches" role="radiogroup" aria-label="Filament colour">
              {product.colors.map((option) => (
                <button
                  key={option.name}
                  type="button"
                  role="radio"
                  aria-checked={color === option.name}
                  aria-label={option.name}
                  title={option.name}
                  className={`swatch${color === option.name ? " is-selected" : ""}`}
                  onClick={() => setColor(option.name)}
                >
                  <i style={{ background: option.hex }} />
                </button>
              ))}
            </div>
          </div>

          <div className="quick__group quick__group--row">
            <div>
              <span className="quick__label">Quantity</span>
              <div className="qty qty--lg" role="group" aria-label="Quantity">
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.max(1, value - 1))}
                  aria-label="Decrease quantity"
                >
                  <Icon name="minus" size={15} />
                </button>
                <span>{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((value) => Math.min(10, value + 1))}
                  aria-label="Increase quantity"
                >
                  <Icon name="plus" size={15} />
                </button>
              </div>
            </div>
            <p className="quick__lead">
              <Icon name="truck" size={15} /> {product.leadTime}
            </p>
          </div>

          <div className="quick__actions">
            <button
              type="button"
              className="btn btn--primary btn--lg btn--block"
              onClick={() => {
                addToCart(product, color, qty);
                closeQuickView();
                openCart();
              }}
            >
              Add to cart · {money(product.price * qty)}
            </button>
            <a className="btn btn--ghost btn--block" href="#/contact" onClick={closeQuickView}>
              Ask about this print
            </a>
          </div>

          <ul className="quick__meta">
            <li>
              <Icon name="printer" size={15} /> {product.size}
            </li>
            <li>
              <Icon name="layers" size={15} /> {product.materials.join(" · ")}
            </li>
            <li>
              <Icon name="leaf" size={15} /> PLA+ is plant-based and recyclable
            </li>
            <li>
              <Icon name="shield" size={15} /> 30-day print guarantee
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------- auth modal */

export function AuthModal() {
  const { authOpen, authMode, closeAuth, openAuth, notify } = useApp();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState<"idle" | "sending">("idle");
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!authOpen) return;
    setError("");
    const timer = window.setTimeout(() => closeRef.current?.focus(), 80);
    return () => window.clearTimeout(timer);
  }, [authOpen, authMode]);

  if (!authOpen) return null;

  const isSignup = authMode === "signup";

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Passwords need at least 6 characters.");
      return;
    }
    setError("");
    setStatus("sending");
    const { data } = await api.authenticate(authMode, {
      name: name.trim() || undefined,
      email: email.trim(),
      password,
    });
    setStatus("idle");
    setPassword("");
    notify(`${isSignup ? "Account created" : "Welcome back"}, ${data.user.name}`, "success");
    closeAuth();
  };

  return (
    <div className="overlay overlay--center">
      <button
        type="button"
        className="overlay__scrim"
        onClick={closeAuth}
        aria-label="Close sign in"
        tabIndex={-1}
      />
      <div className="modal auth" role="dialog" aria-modal="true" aria-labelledby="auth-title">
        <button
          ref={closeRef}
          type="button"
          className="icon-btn quick__close"
          onClick={closeAuth}
          aria-label="Close"
        >
          <Icon name="close" size={20} />
        </button>

        <span className="eyebrow">
          <i className="eyebrow__dot" aria-hidden="true" />
          Castillo account
        </span>
        <h2 id="auth-title">{isSignup ? "Create your account" : "Welcome back"}</h2>
        <p className="auth__lead">
          {isSignup
            ? "Save your colour choices, follow custom orders and check out faster."
            : "Sign in to see your orders, saved filaments and open custom briefs."}
        </p>

        <div className="auth__tabs" role="tablist" aria-label="Account">
          <button
            type="button"
            role="tab"
            aria-selected={!isSignup}
            className={!isSignup ? "is-active" : ""}
            onClick={() => openAuth("signin")}
          >
            Sign in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={isSignup}
            className={isSignup ? "is-active" : ""}
            onClick={() => openAuth("signup")}
          >
            Create account
          </button>
        </div>

        <form className="form" onSubmit={submit} noValidate>
          {isSignup ? (
            <div className="field">
              <label className="field__label" htmlFor="auth-name">
                Name
              </label>
              <input
                id="auth-name"
                className="field__control"
                type="text"
                autoComplete="name"
                placeholder="Alex Castillo"
                value={name}
                onChange={(event) => setName(event.target.value)}
              />
            </div>
          ) : null}

          <div className="field">
            <label className="field__label" htmlFor="auth-email">
              Email
            </label>
            <input
              id="auth-email"
              className="field__control"
              type="email"
              autoComplete="email"
              placeholder="you@example.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="field">
            <label className="field__label" htmlFor="auth-password">
              Password
            </label>
            <input
              id="auth-password"
              className="field__control"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              placeholder="At least 6 characters"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          {error ? (
            <p className="auth__error" role="alert">
              {error}
            </p>
          ) : null}

          <button type="submit" className="btn btn--primary btn--lg btn--block" disabled={status === "sending"}>
            {status === "sending" ? "Just a moment…" : isSignup ? "Create account" : "Sign in"}
            {status === "sending" ? null : <Icon name="arrowRight" size={18} />}
          </button>
        </form>

        <p className="auth__note">
          <Icon name="lock" size={14} />
          <span>
            Demo mode: the Flask API takes over once <code>/api/auth</code> is connected.
          </span>
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ toaster */

export function Toaster() {
  const { toasts, dismissToast, cartOpen } = useApp();

  return (
    <div
      className={`toaster${cartOpen ? " toaster--muted" : ""}`}
      aria-live="polite"
      aria-hidden={cartOpen ? true : undefined}
    >
      {toasts.map((toast) => (
        <div
          className={`toast${toast.tone === "success" ? " toast--success" : ""}`}
          key={toast.id}
          role="status"
        >
          <span className="toast__ico" aria-hidden="true">
            <Icon name={toast.tone === "success" ? "check" : "sparkles"} size={15} strokeWidth={2.2} />
          </span>
          <span>{toast.message}</span>
          <button type="button" onClick={() => dismissToast(toast.id)} aria-label="Dismiss notification">
            <Icon name="close" size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
