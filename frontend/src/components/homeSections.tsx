import { useMemo, useState } from "react";
import {
  CATALOG,
  CATEGORIES,
  IMAGES,
  PROCESS_STEPS,
  STUDIO_CHECKS,
  TESTIMONIALS,
} from "../configs/catalog";
import type { CategoryId } from "../configs/types";
import { Icon, ProductCard, Reveal, SectionHead, Stars } from "./ui";

/* ------------------------------------------------------------- collections */

export function Collections() {
  return (
    <section className="section collections">
      <div className="container">
        <SectionHead
          eyebrow="Browse by room"
          title={
            <>
              Pick a corner, we&rsquo;ll fill it with <em>prints</em>
            </>
          }
          intro="Three small collections, all printed after you order. Every design is available in our full range of filament colours."
          action={
            <a className="link-arrow" href="#/shop">
              View all prints
              <Icon name="arrowRight" size={16} />
            </a>
          }
        />

        <div className="collections__grid">
          {CATEGORIES.map((category, index) => {
            const matching = CATALOG.filter((product) => product.category === category.id);
            const cover = matching[0] ?? CATALOG[0];
            return (
              <Reveal key={category.id} delay={index * 80}>
                <a className="collection" href={`#/shop?cat=${category.id}`}>
                  <img src={cover.image} alt="" loading="lazy" />
                  <span className="collection__shade" aria-hidden="true" />
                  <span className="collection__body">
                    <span className="collection__count">
                      {matching.length} {matching.length === 1 ? "print" : "prints"}
                    </span>
                    <span className="collection__name">{category.name}</span>
                    <span className="collection__blurb">{category.blurb}</span>
                    <span className="collection__cta">
                      Explore {category.name}
                      <Icon name="arrowUpRight" size={16} />
                    </span>
                  </span>
                </a>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ best sellers */

type Filter = "all" | CategoryId;

export function FeaturedPrints() {
  const [filter, setFilter] = useState<Filter>("all");

  const products = useMemo(
    () => (filter === "all" ? CATALOG : CATALOG.filter((product) => product.category === filter)),
    [filter]
  );

  const filters: { id: Filter; label: string }[] = [
    { id: "all", label: "All prints" },
    ...CATEGORIES.map((category) => ({ id: category.id as Filter, label: category.short })),
  ];

  return (
    <section className="section featured" id="featured">
      <div className="container">
        <SectionHead
          eyebrow="Ready to ship"
          title={
            <>
              The prints people keep <em>coming&nbsp;back</em> for
            </>
          }
          intro="Each one is made to order in our studio, checked in daylight and packed in recycled board."
          action={
            <a className="link-arrow" href="#/shop">
              Shop the full collection
              <Icon name="arrowRight" size={16} />
            </a>
          }
        />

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
              <span className="chip__count">
                {item.id === "all"
                  ? CATALOG.length
                  : CATALOG.filter((product) => product.category === item.id).length}
              </span>
            </button>
          ))}
        </div>

        <div className="product-grid">
          {products.map((product, index) => (
            <Reveal key={product.id} delay={index * 60}>
              <ProductCard product={product} />
            </Reveal>
          ))}
        </div>

        <p className="featured__note">
          <Icon name="sparkles" size={16} />
          Don&rsquo;t see your idea? We print custom work every week —
          <a href="#/custom">send us the brief</a>.
        </p>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------- process */

export function ProcessSection() {
  return (
    <section className="section process" id="process">
      <div className="container process__grid">
        <Reveal className="process__media">
          <figure className="process__photo">
            <img
              src={IMAGES.custom}
              alt="Close-up of a 3D printer nozzle laying down bright orange filament"
              loading="lazy"
            />
          </figure>
          <div className="process__quote">
            <span className="process__quote-ico" aria-hidden="true">
              <Icon name="clock" size={18} />
            </span>
            <div>
              <strong>48-hour quotes</strong>
              <span>Every brief gets a real answer within two working days.</span>
            </div>
          </div>
        </Reveal>

        <div className="process__content">
          <SectionHead
            eyebrow="Custom orders"
            title={
              <>
                From sketch to shelf in <em>three</em> steps
              </>
            }
            intro="Bring us a file, a doodle or a broken part. We quote it, print it and post it — you never have to guess what it will cost."
          />

          <ol className="steps">
            {PROCESS_STEPS.map((step) => (
              <li className="step" key={step.step}>
                <span className="step__num">{step.step}</span>
                <div className="step__body">
                  <h3>{step.title}</h3>
                  <p>{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <a className="btn btn--dark" href="#/custom">
            Request a quote
            <Icon name="arrowRight" size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ studio */

export function StudioSection() {
  return (
    <section className="section studio">
      <div className="studio__glow" aria-hidden="true" />
      <div className="container studio__grid">
        <div className="studio__content">
          <SectionHead
            eyebrow="Inside the studio"
            title={
              <>
                Printed by people, not an <em>assembly line</em>
              </>
            }
            intro="Castillo Prints started with one printer on a kitchen table and a stubborn belief that small objects deserve care. Two years later there are five printers, a wall of filament and still one pair of hands checking every order."
          />

          <ul className="checks">
            {STUDIO_CHECKS.map((check) => (
              <li key={check}>
                <span className="checks__ico" aria-hidden="true">
                  <Icon name="check" size={14} strokeWidth={2.2} />
                </span>
                {check}
              </li>
            ))}
          </ul>

          <a className="btn btn--light" href="#/studio">
            Read our story
            <Icon name="arrowRight" size={18} />
          </a>
        </div>

        <Reveal delay={100} className="studio__media">
          <figure className="studio__photo">
            <img
              src={IMAGES.studio}
              alt="A warm home studio with two 3D printers, shelves of filament and finished prints"
              loading="lazy"
            />
          </figure>
          <div className="studio__stat">
            <strong>1,200+</strong>
            <span>prints shipped since 2023</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------ testimonials */

export function Testimonials() {
  return (
    <section className="section testimonials">
      <div className="container">
        <SectionHead
          align="center"
          eyebrow="Kind words"
          title={
            <>
              Makers who came back for <em>seconds</em>
            </>
          }
          intro="We ask every customer how their print arrived. These are a few of the replies."
        />

        <div className="testimonials__grid">
          {TESTIMONIALS.map((testimonial, index) => (
            <Reveal key={testimonial.name} delay={index * 80}>
              <figure className="quote">
                <Stars value={5} size={15} />
                <blockquote>&ldquo;{testimonial.quote}&rdquo;</blockquote>
                <figcaption>
                  <span className="quote__avatar" style={{ background: testimonial.tint }}>
                    {testimonial.initials}
                  </span>
                  <span className="quote__who">
                    <strong>{testimonial.name}</strong>
                    <span>{testimonial.place}</span>
                  </span>
                  <span className="quote__tag">
                    <Icon name="check" size={13} strokeWidth={2.2} />
                    Verified buyer
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* --------------------------------------------------------------- cta band */

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container">
        <Reveal className="cta-band__inner">
          <span className="eyebrow eyebrow--light">
            <i className="eyebrow__dot" aria-hidden="true" />
            No idea too odd
          </span>
          <h2>
            Got something in mind that doesn&rsquo;t exist yet?
          </h2>
          <p>
            Replacement parts, prototypes, a gift nobody else can buy — tell us the idea and
            we&rsquo;ll tell you exactly what it takes to print it.
          </p>
          <div className="cta-band__actions">
            <a className="btn btn--light btn--lg" href="#/custom">
              Request a custom quote
              <Icon name="arrowRight" size={18} />
            </a>
            <a className="btn btn--outline-light btn--lg" href="#/shop">
              Browse ready-to-ship
            </a>
          </div>
          <span className="cta-band__note">
            <Icon name="shield" size={15} /> Fixed price before we start · 30-day print guarantee
          </span>
        </Reveal>
      </div>
    </section>
  );
}