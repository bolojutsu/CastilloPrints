import { useEffect, useState } from "react";
import { useApp } from "../configs/store";
import { Icon, Logo } from "./ui";

const LINKS = [
  { label: "Home", to: "/" },
  { label: "Shop", to: "/shop" },
  { label: "Custom orders", to: "/custom" },
  { label: "The studio", to: "/studio" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const { path, count, openCart, openAuth } = useApp();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [path]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  const isActive = (to: string) => (to === "/" ? path === "/" : path.startsWith(to));

  return (
    <>
      <div className="topbar">
        <div className="topbar__inner">
          <Icon name="truck" size={15} />
          <span>Free US shipping over $75</span>
          <i className="topbar__sep" aria-hidden="true" />
          <span className="topbar__extra">New drops every Friday · made to order in small batches</span>
        </div>
      </div>

      <header className={`header${scrolled ? " is-scrolled" : ""}`}>
        <div className="header__inner container">
          <a className="header__brand" href="#/" aria-label="Castillo Prints — home">
            <Logo />
          </a>

          <nav className="nav" aria-label="Primary">
            {LINKS.map((link) => (
              <a
                key={link.to}
                href={`#${link.to}`}
                className={`nav__link${isActive(link.to) ? " is-active" : ""}`}
                aria-current={isActive(link.to) ? "page" : undefined}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="header__actions">
            <button
              type="button"
              className="icon-btn header__account"
              onClick={() => openAuth("signin")}
              aria-label="Sign in to your account"
              title="Sign in"
            >
              <Icon name="user" size={19} />
            </button>

            <button
              type="button"
              className="cart-btn"
              onClick={openCart}
              aria-label={`Open cart, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <Icon name="cart" size={18} />
              <span className="cart-btn__label">Cart</span>
              <span className={`cart-btn__count${count > 0 ? " is-filled" : ""}`} aria-hidden="true">
                {count}
              </span>
            </button>

            <a className="btn btn--primary btn--sm header__cta" href="#/custom">
              Start a custom order
            </a>

            <button
              type="button"
              className="icon-btn header__menu-btn"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
            >
              <Icon name={menuOpen ? "close" : "menu"} size={21} />
            </button>
          </div>
        </div>

        <div
          id="mobile-nav"
          className={`mobile-nav${menuOpen ? " is-open" : ""}`}
          hidden={!menuOpen}
        >
          <nav className="mobile-nav__links" aria-label="Mobile">
            {LINKS.map((link, index) => (
              <a
                key={link.to}
                href={`#${link.to}`}
                className={`mobile-nav__link${isActive(link.to) ? " is-active" : ""}`}
                style={{ transitionDelay: `${index * 40}ms` }}
              >
                <span>{link.label}</span>
                <Icon name="arrowUpRight" size={18} />
              </a>
            ))}
          </nav>
          <div className="mobile-nav__foot">
            <a className="btn btn--primary btn--block" href="#/custom">
              Start a custom order
            </a>
            <button
              type="button"
              className="btn btn--outline btn--block"
              onClick={() => {
                setMenuOpen(false);
                openAuth("signin");
              }}
            >
              Sign in
            </button>
            <p className="mobile-nav__note">
              <Icon name="truck" size={15} /> Free US shipping on orders over $75
            </p>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header