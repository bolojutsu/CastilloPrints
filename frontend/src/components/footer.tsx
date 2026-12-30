import { useState, type FormEvent } from "react";
import { api } from "../configs/api";
import { useApp } from "../configs/store";
import { Icon, Logo } from "./ui";

const SHOP_LINKS = [
  { label: "Shop all prints", to: "/shop" },
  { label: "Desk & studio", to: "/shop?cat=desk" },
  { label: "Home & shelf", to: "/shop?cat=home" },
  { label: "Gifts & keepsakes", to: "/shop?cat=gifts" },
];

const STUDIO_LINKS = [
  { label: "Our studio", to: "/studio" },
  { label: "Custom orders", to: "/custom" },
  { label: "Contact", to: "/contact" },
];

export default function Footer() {
  const { openAuth, openCart, notify } = useApp();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "done">("idle");

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!email.includes("@") || email.length < 5) {
      notify("Please enter a valid email address", "default");
      return;
    }
    setStatus("loading");
    await api.subscribe(email.trim());
    setStatus("done");
    setEmail("");
    notify("You're on the list — welcome to the studio", "success");
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__rule" aria-hidden="true" />
      <div className="container">
        <div className="footer-news">
          <div>
            <span className="eyebrow eyebrow--light">
              <i className="eyebrow__dot" aria-hidden="true" />
              The drop list
            </span>
            <h2 className="footer-news__title">New prints, two Fridays a month. No noise.</h2>
            <p className="footer-news__text">
              Early access to limited colourways, plus studio notes on what we are printing next.
            </p>
          </div>
          <form className="footer-news__form" onSubmit={submit}>
            <label className="sr-only" htmlFor="footer-email">
              Email address
            </label>
            <div className="footer-news__field">
              <Icon name="mail" size={18} />
              <input
                id="footer-email"
                type="email"
                name="email"
                placeholder="you@example.com"
                autoComplete="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
              <button type="submit" className="btn btn--primary btn--sm" disabled={status === "loading"}>
                {status === "loading" ? "Joining…" : status === "done" ? "You're in" : "Join the list"}
              </button>
            </div>
            <p className="footer-news__hint" aria-live="polite">
              {status === "done"
                ? "Thanks — check your inbox to confirm."
                : "One email per drop. Unsubscribe whenever."}
            </p>
          </form>
        </div>

        <div className="footer-grid">
          <div className="footer-grid__brand">
            <Logo className="logo--light" />
            <p>
              A small 3D printing studio turning files and half-formed ideas into crisp, colourful
              objects — designed, printed and finished to order.
            </p>
            <div className="footer-grid__social">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Castillo Prints on Instagram">
                <Icon name="instagram" size={18} />
              </a>
              <a href="mailto:studio@castilloprints.com" aria-label="Email the studio">
                <Icon name="mail" size={18} />
              </a>
            </div>
          </div>

          <nav className="footer-grid__col" aria-label="Shop">
            <h3>Shop</h3>
            {SHOP_LINKS.map((link) => (
              <a key={link.label} href={`#${link.to}`}>
                {link.label}
              </a>
            ))}
          </nav>

          <nav className="footer-grid__col" aria-label="Studio">
            <h3>Studio</h3>
            {STUDIO_LINKS.map((link) => (
              <a key={link.label} href={`#${link.to}`}>
                {link.label}
              </a>
            ))}
            <a href="#/contact">Wholesale</a>
          </nav>

          <div className="footer-grid__col">
            <h3>Account</h3>
            <button type="button" onClick={() => openAuth("signin")}>
              Sign in
            </button>
            <button type="button" onClick={() => openAuth("signup")}>
              Create account
            </button>
            <button type="button" onClick={openCart}>
              View cart
            </button>
            <span className="footer-grid__note">
              <Icon name="shield" size={15} /> 30-day print guarantee
            </span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Castillo Prints. All rights reserved.</span>
          <span className="footer-bottom__meta">
            <Icon name="pin" size={14} /> Printed in the USA
          </span>
        </div>
      </div>
    </footer>
  );
}