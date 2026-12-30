import { useEffect, useMemo, useState } from "react";
import { api } from "../configs/api";
import { CATALOG, CATEGORIES, categoryName } from "../configs/catalog";
import { useApp } from "../configs/store";
import type { CategoryId, Product } from "../configs/types";
import { Icon, ProductCard, Reveal } from "./ui";

type Filter = "all" | CategoryId;
type Sort = "featured" | "price-asc" | "price-desc" | "rating";

const SORTS: { id: Sort; label: string }[] = [
  { id: "featured", label: "Featured" },
  { id: "price-asc", label: "Price: low to high" },
  { id: "price-desc", label: "Price: high to low" },
  { id: "rating", label: "Top rated" },
];

export default function ShopPage() {
  const { params, navigate } = useApp();
  const [products, setProducts] = useState<Product[]>(CATALOG);
  const [busy, setBusy] = useState(true);
  const [sort, setSort] = useState<Sort>("featured");

  const catParam = params.get("cat");
  const filter: Filter = CATEGORIES.some((category) => category.id === catParam)
    ? (catParam as CategoryId)
    : "all";

  /* Ask Flask for the live catalog; fall back to the bundled one if offline. */
  useEffect(() => {
    let active = true;
    api
      .getProducts()
      .then(({ data }) => {
        if (!active) return;
        if (Array.isArray(data) && data.length > 0) setProducts(data);
        setBusy(false);
      })
      .catch(() => {
        if (active) setBusy(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const visible = useMemo(() => {
    const list = products.filter((product) => filter === "all" || product.category === filter);
    const sorted = [...list];
    if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
    if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
    if (sort === "rating") sorted.sort((a, b) => b.rating - a.rating);
    return sorted;
  }, [products, filter, sort]);

  const setFilter = (next: Filter) => navigate(next === "all" ? "/shop" : `/shop?cat=${next}`);

  const filters: { id: Filter; label: string; count: number }[] = [
    { id: "all", label: "All prints", count: products.length },
    ...CATEGORIES.map((category) => ({
      id: category.id as Filter,
      label: category.name,
      count: products.filter((product) => product.category === category.id).length,
    })),
  ];

  return (
    <>
      <section className="page-head">
        <div className="page-head__bg" aria-hidden="true" />
        <div className="container page-head__inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Shop</span>
          </nav>
          <span className="eyebrow">
            <i className="eyebrow__dot" aria-hidden="true" />
            Printed to order
          </span>
          <h1 className="page-head__title">
            The <em>collection</em>
          </h1>
          <p className="page-head__intro">
            Small runs of decor, desk pieces and personalised gifts — all printed in our studio
            after you order, in the filament colour you choose.
          </p>
          <ul className="page-head__facts">
            <li>
              <Icon name="printer" size={16} /> Made to order in 3–7 days
            </li>
            <li>
              <Icon name="truck" size={16} /> Free US shipping over $75
            </li>
            <li>
              <Icon name="shield" size={16} /> 30-day print guarantee
            </li>
          </ul>
        </div>
      </section>

      <section className="shop" aria-busy={busy}>
        <div className="container">
          <div className="shop__toolbar">
            <div className="chips" role="group" aria-label="Filter prints by category">
              {filters.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`chip${filter === item.id ? " is-active" : ""}`}
                  onClick={() => setFilter(item.id)}
                  aria-pressed={filter === item.id}
                >
                  {item.label}
                  <span className="chip__count">{item.count}</span>
                </button>
              ))}
            </div>

            <label className="select">
              <span className="select__label">Sort</span>
              <span className="select__control">
                <select value={sort} onChange={(event) => setSort(event.target.value as Sort)}>
                  {SORTS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {option.label}
                    </option>
                  ))}
                </select>
                <Icon name="chevronDown" size={16} />
              </span>
            </label>
          </div>

          <p className="shop__count" role="status">
            Showing {visible.length} of {products.length} prints
            {filter === "all" ? "" : ` in ${categoryName(filter)}`}
          </p>

          {visible.length > 0 ? (
            <div className="product-grid">
              {visible.map((product, index) => (
                <Reveal key={product.id} delay={index * 50}>
                  <ProductCard product={product} />
                </Reveal>
              ))}
            </div>
          ) : (
            <div className="empty">
              <span className="empty__ico" aria-hidden="true">
                <Icon name="grid" size={22} />
              </span>
              <h2>Nothing in this collection yet</h2>
              <p>We add new designs every couple of weeks. In the meantime, we can print something just for you.</p>
              <a className="btn btn--primary" href="#/custom">
                Start a custom order
              </a>
            </div>
          )}

          <div className="shop__help">
            <div>
              <span className="eyebrow">
                <i className="eyebrow__dot" aria-hidden="true" />
                Something else in mind?
              </span>
              <h2>We print one-offs every week</h2>
              <p>
                Send a file or a sketch and we&rsquo;ll come back with a fixed quote and a material
                suggestion within two working days.
              </p>
            </div>
            <a className="btn btn--dark" href="#/custom">
              Request a quote
              <Icon name="arrowRight" size={18} />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
