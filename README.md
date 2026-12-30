# Castillo Prints

A single-page storefront for a small-batch 3D-print studio. The UI is a React app that can run entirely from a bundled catalog. A Flask process is the intended API, but it does not register any routes yet, so every write (checkout, contact, custom orders, newsletter, auth) falls back to a local demo response when the server is down.

## Layout

```
CastilloPrints/
├── frontend/          React + TypeScript + Vite
│   └── src/
│       ├── main.tsx           mounts <App> into #root
│       ├── App.tsx            shell: header, route, footer, overlays
│       ├── configs/
│       │   ├── store.tsx      routing, cart, overlays, toasts
│       │   ├── catalog.ts     products, copy, shipping constants
│       │   ├── api.ts         fetch client with offline fallback
│       │   └── types.ts       shared product, cart, and payload types
│       ├── components/        pages and overlays
│       ├── styles/            hand-written CSS, imported from index.css
│       └── utils/sn.ts        cn() — clsx + tailwind-merge
├── api/index.py       Flask app factory and CORS only
└── requirements.txt   flask, flask-cors, python-dotenv
```

`frontend/README.md` is the Vite template note. This file describes the app.

## How a page is chosen

There is no router library. `AppProvider` in `frontend/src/configs/store.tsx` reads `window.location.hash` and keeps a `route` string such as `/shop?cat=desk`.

Allowed paths are `/`, `/shop`, `/custom`, `/studio`, and `/contact`. Anything else is rewritten to `/`. The query string is kept and exposed as `params` (`URLSearchParams`).

`navigate(to)` writes the next hash. A `hashchange` listener updates React state, and a change of path scrolls the window to the top. Header and footer links are plain `<a href="#/shop">` anchors, so the browser fires that event on its own.

`Shell` in `App.tsx` renders one page from `path`:

| Hash | Component | What it does |
| --- | --- | --- |
| `#/` | `HomePage` | Hero, category tiles, featured grid, process, studio, testimonials |
| `#/shop` | `ShopPage` | Catalog with category chips and sort |
| `#/custom` | `CustomOrderPage` | Quote form |
| `#/studio` | `AboutPage` | Static studio story |
| `#/contact` | `ContactPage` | Contact form |

Header, footer, cart drawer, quick view, auth modal, and toaster stay mounted on every route.

Shop filters live in the hash. `navigate("/shop?cat=home")` sets the category; `cat` must be `desk`, `home`, or `gifts`, otherwise the shop shows everything. Sort (`featured`, `price-asc`, `price-desc`, `rating`) is component state and is not written to the URL. The homepage featured grid filters the same catalog in local state and does not call the API.

## Catalog

`frontend/src/configs/catalog.ts` is the source of product and marketing data until the API exists.

- `CATALOG` is six `Product` records. Images are imported from `frontend/src/assets` so Vite hashes them into the bundle.
- Categories are `desk`, `home`, and `gifts`.
- `FREE_SHIPPING_THRESHHOLD` is `75` and `SHIPPING_FLAT` is `6.5`. Shipping is `0` when the cart is empty or the subtotal is at least $75; otherwise it is the flat rate. Totals are computed in the store, not on the server.
- `money()` formats USD with `toLocaleString`.
- Copy used by the homepage, studio page, and custom-order FAQ (`HERO_STATS`, `PROCESS_STEPS`, `TESTIMONIALS`, `CUSTOM_FAQ`, and the rest) lives in the same file.

## App state

`useApp()` reads one React context. Calling it outside `AppProvider` throws.

**Cart.** A line is `{ productId, color, qty }`, keyed by `productId::color`. Adding the same product and color increments quantity, capped at 10. `entries` joins each line back to `CATALOG` and drops lines whose product no longer exists. `count`, `subtotal`, `shipping`, `total`, and `shippingRemaining` are derived.

Lines are written to `localStorage` under `castillo.cart.v2` whenever they change. On load, stored rows are checked against the catalog: unknown products are dropped, unknown colors fall back to the product’s first color, and quantity is clamped to 1–10. If storage throws, the in-memory cart still works for the session.

**Overlays.** Cart, quick view, and auth are booleans (or a `Product | null`) on the same context. While any of them is open, `document.body` overflow is set to `hidden`, and `Escape` closes all three.

**Toasts.** `notify(message, tone)` appends a toast and removes it after 3400ms. The list keeps at most the newest toast plus the one before it (`slice(-1)` before append). `Toaster` renders them; the cart drawer shifts them when it is open.

Checkout, auth, and the other forms do not persist a session. Auth’s success payload (including the demo token) is only used to build the toast, then discarded.

## API client

`frontend/src/configs/api.ts` is the only `fetch` layer. Base URL is `import.meta.env.VITE_API_URL` with a trailing slash stripped, or `/api` when that env var is unset.

`request()` never throws. A non-OK response or a network error returns `{ data: fallback(), source: "local" }`. A successful JSON body returns `{ data, source: "api" }`. In Vite dev, the catch path logs `[castillo] … unreachable, using local fallback.`

| Method | Request | Fallback |
| --- | --- | --- |
| `api.getProducts()` | `GET /products` | `CATALOG` |
| `api.createOrder(payload)` | `POST /orders` | `{ id, status: "received" }` |
| `api.submitCustomOrder(payload)` | `POST /custom-orders` | same shape |
| `api.sendMessage(payload)` | `POST /contact` | same shape |
| `api.subscribe(email)` | `POST /newsletter` | `{ ok: true }` |
| `api.authenticate(mode, payload)` | `POST /auth/login` or `/auth/register` | `{ token: "demo-session", user }` |

Fallback reference ids look like `CP-` plus a short base-36 timestamp and two random digits. Callers only read `data.id` or `data.user.name`; they do not branch on `source`, so a failed API call still looks like a successful submit in the UI.

Who calls it:

- **Shop** loads products on mount and replaces the bundled catalog only when the response is a non-empty array. The initial render already shows `CATALOG`, with `aria-busy` until the request settles.
- **Cart drawer** `checkout` posts `{ lines, subtotal }`, shows the reference, clears the cart, and toasts. There is no payment step.
- **Custom order** validates name (2+ characters), email, and idea (12+ characters), then posts the brief.
- **Contact** validates name, email, and message (10+ characters), then posts.
- **Footer** checks that the newsletter email contains `@` and is at least 5 characters, then posts.
- **Auth modal** requires a plausible email and a password of at least 6 characters, then posts. The returned token is not stored.

## Flask

`api/index.py` builds a Flask app and enables CORS. Allowed origins are `http://localhost:5173`, `http://127.0.0.1:5173`, `http://localhost:3000`, plus `frontend_url` from the environment (and the www / non-www twin when the value is `https`). `python api/index.py` binds `127.0.0.1:5000`. Debug follows `FLASK_DEBUG=true`.

No blueprints or routes are registered. The paths in the table above are the contract the frontend already calls; they are not implemented on the server.

## UI structure

Shared widgets are in `frontend/src/components/ui.tsx`: inline SVG icons, logo, star ratings, `ProductCard` (add to cart + open quick view), and `Reveal` for scroll-in sections.

`ProductCard` and quick view both call `addToCart(product, color)`, which toasts “added to your cart”. Quick view is a modal over the current page; it does not change the hash.

Styling is Tailwind v4 (`@import "tailwindcss"` in `src/index.css`) plus component CSS in `src/styles/` (`global`, `header`, `footer`, `hero`, `home`, `pages`, `overlays`, `shop`). Most layout uses those class names rather than utility classes. `cn()` in `utils/sn.ts` is available for conditional Tailwind classes.

`index.html` sets the document title to `CastilloPrints`, a favicon, and a viewport meta tag. `main.tsx` renders `<App>` in `StrictMode`.

## Build

Frontend scripts, from `frontend/`:

```bash
npm install
npm run dev       # Vite dev server
npm run build     # tsc -b && vite build
npm run preview   # serve the production build
npm run lint      # oxlint
```

`vite.config.ts` registers `@vitejs/plugin-react`, `@tailwindcss/vite`, and `vite-plugin-singlefile` (production JS and CSS inlined into one HTML file). `@` aliases to `frontend/src`. `babel-plugin-react-compiler` is installed; the Vite config does not pass it to the React plugin, so the compiler is not active.

API dependencies:

```bash
pip install -r requirements.txt
python api/index.py
```

Point the frontend at it with `VITE_API_URL` (for example `http://127.0.0.1:5000/api`) once those routes exist. Until then the UI is fully usable against the local catalog and the demo fallbacks.
