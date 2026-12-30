import { useState, type ChangeEvent, type FormEvent } from "react";
import { api } from "../configs/api";
import { CONTACT_SUBJECTS } from "../configs/catalog";
import { useApp } from "../configs/store";
import type { ContactPayload } from "../configs/types";
import { Icon } from "./ui";

const EMPTY: ContactPayload = { name: "", email: "", subject: CONTACT_SUBJECTS[0], message: "" };

const INFO = [
  { icon: "mail", title: "Email", body: "studio@castilloprints.com", note: "Replies within one working day" },
  { icon: "clock", title: "Studio hours", body: "Mon – Fri, 9:00 – 17:30", note: "Prints run over the weekend too" },
  { icon: "truck", title: "Shipping", body: "US 2–4 days · free over $75", note: "International quoted at checkout" },
  { icon: "shield", title: "Returns", body: "30-day print guarantee", note: "If it fails, we reprint it" },
] as const;

export default function ContactPage() {
  const { notify } = useApp();
  const [form, setForm] = useState<ContactPayload>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactPayload, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [reference, setReference] = useState("");

  const update =
    (field: keyof ContactPayload) =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      const value = event.target.value;
      setForm((current) => ({ ...current, [field]: value }));
      setErrors((current) => ({ ...current, [field]: undefined }));
    };

  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Partial<Record<keyof ContactPayload, string>> = {};
    if (form.name.trim().length < 2) next.name = "Please tell us your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) next.email = "That email doesn't look right.";
    if (form.message.trim().length < 10) next.message = "A little more detail helps us help you.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setStatus("sending");
    const { data } = await api.sendMessage({
      ...form,
      name: form.name.trim(),
      email: form.email.trim(),
    });
    setReference(data.id);
    setStatus("sent");
    notify("Message sent — we'll be in touch", "success");
  };

  return (
    <>
      <section className="page-head">
        <div className="page-head__bg" aria-hidden="true" />
        <div className="container page-head__inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Contact</span>
          </nav>
          <span className="eyebrow">
            <i className="eyebrow__dot" aria-hidden="true" />
            Say hello
          </span>
          <h1 className="page-head__title">
            Questions, files or <em>just a hello</em>
          </h1>
          <p className="page-head__intro">
            Whether it&rsquo;s a colour question, a wholesale enquiry or a photo of something you
            wish existed — this reaches a real person at the printer.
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
                <h2>Message sent</h2>
                <p>
                  Thanks {form.name.split(" ")[0] || "there"} — we&rsquo;ve got it. Expect a reply
                  at <strong>{form.email}</strong> within one working day.
                </p>
                <span className="success__ref">
                  Reference <strong>{reference}</strong>
                </span>
                <div className="success__actions">
                  <a className="btn btn--primary" href="#/shop">
                    Browse the collection
                  </a>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => {
                      setForm(EMPTY);
                      setErrors({});
                      setReference("");
                      setStatus("idle");
                    }}
                  >
                    Send another message
                  </button>
                </div>
              </div>
            ) : (
              <form className="form" onSubmit={submit} noValidate>
                <div className="form__head">
                  <h2>Send a message</h2>
                  <p>We answer every message ourselves, usually the same day.</p>
                </div>

                <div className="form__row">
                  <div className="field">
                    <label className="field__label" htmlFor="ct-name">
                      Your name *
                    </label>
                    <input
                      id="ct-name"
                      className={`field__control${errors.name ? " has-error" : ""}`}
                      type="text"
                      autoComplete="name"
                      placeholder="Alex Castillo"
                      value={form.name}
                      onChange={update("name")}
                      aria-invalid={Boolean(errors.name)}
                      required
                    />
                    {errors.name ? <span className="field__error">{errors.name}</span> : null}
                  </div>
                  <div className="field">
                    <label className="field__label" htmlFor="ct-email">
                      Email *
                    </label>
                    <input
                      id="ct-email"
                      className={`field__control${errors.email ? " has-error" : ""}`}
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={form.email}
                      onChange={update("email")}
                      aria-invalid={Boolean(errors.email)}
                      required
                    />
                    {errors.email ? <span className="field__error">{errors.email}</span> : null}
                  </div>
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="ct-subject">
                    What is it about?
                  </label>
                  <span className="field__select">
                    <select id="ct-subject" className="field__control" value={form.subject} onChange={update("subject")}>
                      {CONTACT_SUBJECTS.map((subject) => (
                        <option key={subject} value={subject}>
                          {subject}
                        </option>
                      ))}
                    </select>
                    <Icon name="chevronDown" size={16} />
                  </span>
                </div>

                <div className="field">
                  <label className="field__label" htmlFor="ct-message">
                    Message *
                  </label>
                  <textarea
                    id="ct-message"
                    className={`field__control${errors.message ? " has-error" : ""}`}
                    rows={6}
                    placeholder="Tell us what you need — order number, file link, colour ideas, anything useful."
                    value={form.message}
                    onChange={update("message")}
                    aria-invalid={Boolean(errors.message)}
                    required
                  />
                  {errors.message ? <span className="field__error">{errors.message}</span> : null}
                </div>

                <div className="form__foot">
                  <button type="submit" className="btn btn--primary btn--lg" disabled={status === "sending"}>
                    {status === "sending" ? "Sending…" : "Send message"}
                    {status === "sending" ? null : <Icon name="arrowRight" size={18} />}
                  </button>
                  <span className="form__note">
                    <Icon name="clock" size={15} /> Typical reply time: under 24 hours
                  </span>
                </div>
              </form>
            )}
          </div>

          <aside className="form-aside">
            {INFO.map((item) => (
              <div className="side-card side-card--info" key={item.title}>
                <span className="side-card__ico" aria-hidden="true">
                  <Icon name={item.icon} size={18} />
                </span>
                <div>
                  <h3>{item.title}</h3>
                  <p className="side-card__strong">{item.body}</p>
                  <p className="side-card__meta">{item.note}</p>
                </div>
              </div>
            ))}

            <div className="side-card side-card--dark">
              <h3>Need a quote instead?</h3>
              <p>The custom order form gets you a print plan and fixed price in 48 hours.</p>
              <a className="btn btn--light btn--sm" href="#/custom">
                Open the brief form
                <Icon name="arrowRight" size={16} />
              </a>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
