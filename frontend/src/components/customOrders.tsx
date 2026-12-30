import { useState, type ChangeEvent, type FormEvent } from "react";
import { api } from "../configs/api";
import { CUSTOM_FAQ } from "../configs/catalog";
import { useApp } from "../configs/store";
import type { CustomOrderPayload } from "../configs/types";
import { Icon } from "./ui";

const BUDGETS = ["Under $30", "$30 – $60", "$60 – $120", "$120+", "Not sure yet"];

const EMPTY: CustomOrderPayload = {
  name: "",
  email: "",
  idea: "",
  quantity: 1,
  colors: "",
  deadline: "",
  budget: BUDGETS[1],
};

export default function CustomOrderPage() {
  const { notify } = useApp();
  const [form, setForm] = useState<CustomOrderPayload>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof CustomOrderPayload, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [reference, setReference] = useState("");

  const update =
    (field: keyof CustomOrderPayload) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setForm((current) => ({
        ...current,
        [field]: field === "quantity" ? Math.max(1, Number(value) || 1) : value,
      }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };

  const validate = () => {
    const next: Partial<Record<keyof CustomOrderPayload, string>> = {};
    if (form.name.trim().length < 2) next.name = "Tell us who we're replying to.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = "That email doesn't look right.";
    if (form.idea.trim().length < 12) next.idea = "A sentence or two about the idea helps us quote it properly.";
    return next;
  };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    const { data } = await api.submitCustomOrder({ ...form, name: form.name.trim(), email: form.email.trim() });
    setReference(data.id);
    setStatus("sent");
    notify("Brief received — we'll reply within two working days", "success");
  };

  const reset = () => {
    setForm(EMPTY);
    setErrors({});
    setReference("");
    setStatus("idle");
  };

  return (
    <>
      <section className="page-head">
        <div className="page-head__bg" aria-hidden="true" />
        <div className="container page-head__inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Custom orders</span>
          </nav>
          <span className="eyebrow">
            <i className="eyebrow__dot" aria-hidden="true" />
            Custom orders
          </span>
          <h1 className="page-head__title">
            If you can describe it, we can <em>print it</em>
          </h1>
          <p className="page-head__intro">
            Replacement parts, prototypes, gifts nobody else can buy. Send the brief and you&rsquo;ll
            get a print plan, a material suggestion and a fixed price — usually within 48 hours.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container form-layout">
          <div className="form-card">
            {status === "sent" ? (
              <div className="success" role="status">
                <span className="success__ico" aria-hidden="true">
                  <Icon name="check" size={26} strokeWidth={2.2} />
                </span>
                <h2>Brief received</h2>
                <p>
                  Thanks {form.name.split(" ")[0] || "there"} — we&rsquo;ve logged your request and
                  we&rsquo;ll reply to <strong>{form.email}</strong> within two working days with a
                  print plan and a fixed quote.
                </p>
                <span className="success__ref">
                  Reference <strong>{reference}</strong>
                </span>
                <div className="success__actions">
                  <button type="button" className="btn btn--primary" onClick={reset}>
                    Send another brief
                  </button>
                  <a className="btn btn--ghost" href="#/shop">
                    Browse prints
                  </a>
                </div>
              </div>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <div className="form__head">
                  <h2>Tell us about the print</h2>
                  <p>Fields marked with * are required. Files can follow by reply once we&rsquo;ve said hello.</p>
                </div>

                <div className="form__row">
                  <div className="field">
                    <label className="field__label" htmlFor="co-name">
                      Your name *
                    </label>
                    <input
                      id="co-name"
                      className={`field__control${errors.name ? " has-error" : ""}`}
                      type="text"
                      autoComplete="name"
                      placeholder="Alex Castillo"
                      value={form.name}
                      onChange={update("name")}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "co-name-error" : undefined}
                      required
                    />
                    {errors.name ? (
                      <span className="field__error" id="co-name-error">
                        {errors.name}
                      </span>
                    ) : null}
                  </div>

                  <div className="field">
                    <label className="field__label" htmlFor="co-email">
                      Email *
                    </label>
                    <input
                      id="co-email"
                      className={`field__control${errors.email ? " has-error" : ""}`}
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={update("email")}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "co-email-error" : undefined}
                      required
                    />
                    {errors.email ? (
                      <span className="field__error" id="co-email-error">
                        {errors.email}
                      </span>
                    ) : null}
                  </div>
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="co-idea">
                    What are we making? *
                  </label>
                  <textarea
                    id="co-idea"
                    className={`field__control${errors.idea ? " has-error" : ""}`}
                    rows={5}
                    placeholder="A phone stand that fits a case, an award shaped like our logo, a replacement knob for a 1970s lamp…"
                    value={form.idea}
                    onChange={update("idea")}
                    aria-invalid={Boolean(errors.idea)}
                    aria-describedby={errors.idea ? "co-idea-error" : "co-idea-hint"}
                    required
                  />
                  {errors.idea ? (
                    <span className="field__error" id="co-idea-error">
                      {errors.idea}
                    </span>
                  ) : (
                    <span className="field__hint" id="co-idea-hint">
                      Rough is fine. Sizes, colours, a link to a reference — anything you have.
                    </span>
                  )}
                </div>

                <div className="form__row form__row--three">
                  <div className="field">
                    <label className="field__label" htmlFor="co-qty">
                      Quantity
                    </label>
                    <input
                      id="co-qty"
                      className="field__control"
                      type="number"
                      min={1}
                      max={50}
                      inputMode="numeric"
                      value={form.quantity}
                      onChange={update("quantity")}
                    />
                  </div>

                  <div className="field">
                    <label className="field__label" htmlFor="co-budget">
                      Budget
                    </label>
                    <span className="field__select">
                      <select id="co-budget" className="field__control" value={form.budget} onChange={update("budget")}>
                        {BUDGETS.map((budget) => (
                          <option key={budget} value={budget}>
                            {budget}
                          </option>
                        ))}
                      </select>
                      <Icon name="chevronDown" size={16} />
                    </span>
                  </div>

                  <div className="field">
                    <label className="field__label" htmlFor="co-deadline">
                      Needed by
                    </label>
                    <input
                      id="co-deadline"
                      className="field__control"
                      type="date"
                      value={form.deadline}
                      onChange={update("deadline")}
                    />
                  </div>
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="co-colors">
                    Colours or finish
                  </label>
                  <input
                    id="co-colors"
                    className="field__control"
                    type="text"
                    placeholder="Matte black, or the ember orange from your shop"
                    value={form.colors}
                    onChange={update("colors")}
                  />
                </div>

                <div className="form__foot">
                  <button type="submit" className="btn btn--primary btn--lg" disabled={status === "sending"}>
                    {status === "sending" ? "Sending brief…" : "Send the brief"}
                    {status === "sending" ? null : <Icon name="arrowRight" size={18} />}
                  </button>
                  <span className="form__note">
                    <Icon name="lock" size={15} /> No payment until you approve the quote.
                  </span>
                </div>
              </form>
            )}
          </div>

          <aside className="form-aside">
            <div className="side-card">
              <h3>What happens next</h3>
              <ol className="side-steps">
                <li>
                  <span>01</span>
                  <div>
                    <strong>We read it properly</strong>
                    <p>A human checks the brief and asks anything that&rsquo;s missing.</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>Fixed quote in 48h</strong>
                    <p>Material, colour, finish, price and a realistic ship date.</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>Printed and posted</strong>
                    <p>Approve the quote and we start printing the same week.</p>
                  </div>
                </li>
              </ol>
            </div>

            <div className="side-card side-card--tint">
              <h3>Price guide</h3>
              <ul className="price-guide">
                <li>
                  <span>Small piece, one colour</span>
                  <strong>from $18</strong>
                </li>
                <li>
                  <span>Desk-sized object</span>
                  <strong>$30 – $70</strong>
                </li>
                <li>
                  <span>CAD modelling from scratch</span>
                  <strong>from $25</strong>
                </li>
                <li>
                  <span>Bulk run (10+)</span>
                  <strong>quoted per job</strong>
                </li>
              </ul>
            </div>

            <div className="side-card side-card--dark">
              <h3>Rather talk it through?</h3>
              <p>Email a photo or a voice note and we&rsquo;ll take it from there.</p>
              <a className="side-card__link" href="mailto:studio@castilloprints.com">
                <Icon name="mail" size={17} />
                studio@castilloprints.com
              </a>
              <span className="side-card__meta">
                <Icon name="clock" size={15} /> Typical reply time: under 24 hours
              </span>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--tight faq">
        <div className="container faq__inner">
          <div className="faq__head">
            <span className="eyebrow">
              <i className="eyebrow__dot" aria-hidden="true" />
              Good to know
            </span>
            <h2>Custom order questions</h2>
          </div>
          <div className="faq__list">
            {CUSTOM_FAQ.map((item, index) => (
              <details className="faq__item" key={item.q} open={index === 0}>
                <summary>
                  {item.q}
                  <Icon name="chevronDown" size={18} />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
