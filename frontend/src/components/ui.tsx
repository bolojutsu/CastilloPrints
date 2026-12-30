import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { categoryName, money } from "../configs/catalog";
import { useApp } from "../configs/store";
import type { Product } from "../configs/types";

/* --------------------------------------------------------------- icon set */

const ICONS = {
  cart: (
    <>
      <path d="M2.8 4h2.3l2.4 11.5h10.8L20.2 7H6.1" />
      <circle cx="9.2" cy="19.6" r="1.4" />
      <circle cx="17.6" cy="19.6" r="1.4" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.7-3.7" />
    </>
  ),
  menu: (
    <>
      <path d="M3.5 7h17" />
      <path d="M3.5 12h17" />
      <path d="M3.5 17h17" />
    </>
  ),
  close: (
    <>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </>
  ),
  arrowRight: (
    <>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </>
  ),
  arrowUpRight: (
    <>
      <path d="M7 17 17 7" />
      <path d="M8.5 7H17v8.5" />
    </>
  ),
  check: <path d="m4.5 12.6 5 5L19.8 6.9" />,
  star: (
    <path
      d="m12 3.3 2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1L3.2 9.8l6.1-.9z"
      fill="currentColor"
      stroke="none"
    />
  ),
  plus: (
    <>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </>
  ),
  minus: <path d="M5 12h14" />,
  trash: (
    <>
      <path d="M4 7h16" />
      <path d="M9.5 7V4.5h5V7" />
      <path d="m6.5 7 1 13h9l1-13" />
    </>
  ),
  printer: (
    <>
      <path d="M7.5 8V4h9v4" />
      <rect x="4" y="8" width="16" height="8" rx="2" />
      <path d="M8 16h8v4H8z" />
    </>
  ),
  truck: (
    <>
      <path d="M2.8 6.5h10.7v9.8H2.8z" />
      <path d="M13.5 9.5h3.9l3.3 3.3v3.5h-7.2z" />
      <circle cx="7" cy="18.2" r="1.6" />
      <circle cx="17" cy="18.2" r="1.6" />
    </>
  ),
  leaf: (
    <>
      <path d="M5 19c0-8.4 6-13.4 14.5-13.4 0 8.4-5.4 13.4-14.5 13.4z" />
      <path d="M5 19c3-5.2 7-8.4 12.5-10.2" />
    </>
  ),
  sparkles: (
    <>
      <path d="m12 3.4 1.8 4.8 4.8 1.8-4.8 1.8L12 16.6l-1.8-4.8-4.8-1.8 4.8-1.8z" />
      <path d="m18.2 15.4.9 2.1 2.1.9-2.1.9-.9 2.1-.9-2.1-2.1-.9 2.1-.9z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.2 5.2 6v5.9c0 4.4 2.9 7.4 6.8 8.9 3.9-1.5 6.8-4.5 6.8-8.9V6z" />
      <path d="m9.2 12 2 2 3.6-3.7" />
    </>
  ),
  user: (
    <>
      <circle cx="12" cy="8.4" r="3.8" />
      <path d="M4.6 20c1.3-3.6 4-5.4 7.4-5.4s6.1 1.8 7.4 5.4" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.2" width="18" height="13.6" rx="2.2" />
      <path d="m3.6 7.2 8.4 5.9 8.4-5.9" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.2s7-6.4 7-11.2a7 7 0 1 0-14 0c0 4.8 7 11.2 7 11.2z" />
      <circle cx="12" cy="10" r="2.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.4V12l3.2 2" />
    </>
  ),
  instagram: (
    <>
      <rect x="3.6" y="3.6" width="16.8" height="16.8" rx="5" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="17.1" cy="6.9" r="1" fill="currentColor" stroke="none" />
    </>
  ),
  chevronDown: <path d="m6 9.5 6 6 6-6" />,
  layers: (
    <>
      <path d="m12 3.4 8.6 4.7-8.6 4.7-8.6-4.7z" />
      <path d="m3.4 12.6 8.6 4.7 8.6-4.7" />
      <path d="m3.4 16.9 8.6 4.7 8.6-4.7" />
    </>
  ),
  lock: (
    <>
      <rect x="5.2" y="10.4" width="13.6" height="9.4" rx="2.2" />
      <path d="M8.6 10.4V8.2a3.4 3.4 0 0 1 6.8 0v2.2" />
    </>
  ),
  grid: (
    <>
      <rect x="4" y="4" width="7" height="7" rx="1.6" />
      <rect x="13" y="4" width="7" height="7" rx="1.6" />
      <rect x="4" y="13" width="7" height="7" rx="1.6" />
      <rect x="13" y="13" width="7" height="7" rx="1.6" />
    </>
  ),
} as const;

export type IconName = keyof typeof ICONS;

export function Icon({
  name,
  size = 20,
  className,
  strokeWidth = 1.6,
}: {
  name: IconName;
  size?: number;
  className?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {ICONS[name]}
    </svg>
  );
}

/* -------------------------------------------------------------------- logo */

export function Logo({ className }: { className?: string }) {
  return (
    <span className={`logo${className ? ` ${className}` : ""}`}>
      <span className="logo__mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" width="22" height="22" fill="none">
          <path d="M16 4.5 25.5 10 16 15.5 6.5 10z" fill="#e1552b" />
          <path
            d="m6.5 15.4 9.5 5.5 9.5-5.5"
            stroke="#f2b33d"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="m6.5 20.3 9.5 5.5 9.5-5.5"
            stroke="#2fa37c"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="logo__text">
        <span className="logo__name">Castillo Prints</span>
        <span className="logo__sub">3D print studio</span>
      </span>
    </span>
  );
}

/* ------------------------------------------------------------------ reveal */

export function Reveal({
  children,
  delay = 0,
  className = "",
  style,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={`reveal${visible ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
      style={{ ...style, transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------- stars */

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="stars" role="img" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((index) => (
        <Icon
          key={index}
          name="star"
          size={size}
          className={index <= Math.round(value) ? "stars__on" : "stars__off"}
        />
      ))}
    </span>
  );
}

/* ------------------------------------------------------------ section head */

export function SectionHead({
  eyebrow,
  title,
  intro,
  align = "left",
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  action?: ReactNode;
}) {
  return (
    <div className={`section-head${align === "center" ? " section-head--center" : ""}`}>
      <div className="section-head__text">
        <span className="eyebrow">
          <i className="eyebrow__dot" aria-hidden="true" />
          {eyebrow}
        </span>
        <h2 className="section-head__title">{title}</h2>
        {intro ? <p className="section-head__intro">{intro}</p> : null}
      </div>
      {action ? <div className="section-head__action">{action}</div> : null}
    </div>
  );
}

/* ------------------------------------------------------------- product card */

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, openQuickView } = useApp();
  const compare = product.compareAt;

  return (
    <article className="product">
      <div className="product__media">
        <button
          type="button"
          className="product__open"
          onClick={() => openQuickView(product)}
          aria-label={`View details for ${product.name}`}
        >
          <img src={product.image} alt={product.name} width={760} height={760} loading="lazy" />
        </button>
        {product.badge ? <span className="product__badge">{product.badge}</span> : null}
        <button
          type="button"
          className="product__add"
          onClick={() => addToCart(product, product.colors[0].name)}
          aria-label={`Quick add ${product.name} to cart`}
          title="Quick add to cart"
        >
          <Icon name="plus" size={18} />
        </button>
      </div>
      <div className="product__body">
        <div className="product__meta">
          <span className="product__cat">{categoryName(product.category)}</span>
          <span className="product__rating">
            <Icon name="star" size={12} />
            {product.rating.toFixed(1)}
          </span>
        </div>
        <h3 className="product__name">
          <button type="button" onClick={() => openQuickView(product)}>
            {product.name}
          </button>
        </h3>
        <p className="product__tagline">{product.tagline}</p>
        <div className="product__foot">
          <span className="product__price">
            {money(product.price)}
            {compare ? <s>{money(compare)}</s> : null}
          </span>
          <span className="product__swatches" aria-hidden="true">
            {product.colors.slice(0, 4).map((color) => (
              <i key={color.name} style={{ background: color.hex }} />
            ))}
          </span>
        </div>
      </div>
    </article>
  );
}
