import { IMAGES, STUDIO_PILLARS, STUDIO_STATS } from "../configs/catalog";
import { CtaBand } from "./homeSections";
import { Icon, Reveal, type IconName } from "./ui";

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="page-head__bg" aria-hidden="true" />
        <div className="container page-head__inner">
          <nav className="crumbs" aria-label="Breadcrumb">
            <a href="#/">Home</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">The studio</span>
          </nav>
          <span className="eyebrow">
            <i className="eyebrow__dot" aria-hidden="true" />
            About Castillo Prints
          </span>
          <h1 className="page-head__title">
            A small studio with a big <em>filament shelf</em>
          </h1>
          <p className="page-head__intro">
            We design, print and finish every piece in-house — which means we can tell you exactly
            how it was made, and fix it if something isn&rsquo;t right.
          </p>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <figure className="story__photo">
            <img
              src={IMAGES.studio}
              alt="The Castillo Prints studio: printers on a wooden bench, filament shelves and finished prints"
              loading="lazy"
            />
            <figcaption>Our studio, mid-morning. Yes, the shelves are usually that tidy.</figcaption>
          </figure>

          <div className="story">
            <div>
              <span className="eyebrow">
                <i className="eyebrow__dot" aria-hidden="true" />
                How it started
              </span>
              <h2>
                One printer, a kitchen table and a <em>stubborn idea</em>
              </h2>
            </div>
            <div className="story__body">
              <p>
                Castillo Prints began in 2023 with a second-hand printer that jammed every other
                print and a pile of friends asking for &ldquo;just one little thing&rdquo;. A
                replacement knob here, a present for a hard-to-buy-for parent there. Word travelled
                faster than we expected.
              </p>
              <p>
                Today we run five printers and stock 24 colours, but the process has not really
                changed: someone asks for something, we work out the cleanest way to print it, and
                we check it in daylight before it goes in the box.
              </p>
              <p>
                We are deliberately small. It means we can change a colour, tweak a tolerance or
                reprint a part without a committee — and it means the person answering your email is
                the person standing next to the printer.
              </p>
            </div>
          </div>

          <dl className="studio-stats">
            {STUDIO_STATS.map((stat, index) => (
              <Reveal key={stat.label} delay={index * 70}>
                <div className="studio-stats__item">
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              </Reveal>
            ))}
          </dl>

          <div className="pillars">
            {STUDIO_PILLARS.map((pillar, index) => (
              <Reveal key={pillar.title} delay={index * 80}>
                <article className="pillar">
                  <span className="pillar__ico" aria-hidden="true">
                    <Icon name={pillar.icon as IconName} size={20} />
                  </span>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}