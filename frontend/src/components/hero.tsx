import { HERO_STATS, IMAGES, MARQUEE_ITEMS } from "../configs/catalog";
import { Icon, Reveal, Stars } from "./ui";

const Hero = () => {
    return (
        <section className="hero">
        <div className="hero__bg" aria-hidden="true" />
  
        <div className="container hero__grid">
          <div className="hero__copy">
            <Reveal>
              <span className="pill">
                <i className="pill__dot" aria-hidden="true" />
                Fresh off the printer
              </span>
            </Reveal>
  
            <Reveal delay={70}>
              <h1 className="hero__title">
                Small-batch prints for desks, shelves and <em>big ideas</em>.
              </h1>
            </Reveal>
  
            <Reveal delay={130}>
              <p className="hero__intro">
                Castillo Prints turns files and half-formed ideas into crisp, colourful objects —
                designed, printed and hand-finished in our studio, one at a time.
              </p>
            </Reveal>
  
            <Reveal delay={190}>
              <div className="hero__actions">
                <a className="btn btn--primary btn--lg" href="#/shop">
                  Shop the collection
                  <Icon name="arrowRight" size={18} />
                </a>
                <a className="btn btn--ghost btn--lg" href="#/custom">
                  Start a custom order
                </a>
              </div>
            </Reveal>
  
            <Reveal delay={250}>
              <dl className="hero__stats">
                {HERO_STATS.map((stat) => (
                  <div key={stat.label}>
                    <dt>{stat.value}</dt>
                    <dd>{stat.label}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
  
          <Reveal delay={150} className="hero__art">
            <div className="hero__halo" aria-hidden="true" />
  
            <figure className="hero__photo">
              <img
                src={IMAGES.hero}
                alt="A colourful collection of 3D printed objects arranged on a warm cream surface"
                width={1200}
                height={1500}
                fetchPriority="high"
              />
            </figure>
  
            <div className="hero__chip hero__chip--print">
              <span className="hero__chip-ico" aria-hidden="true">
                <Icon name="printer" size={18} />
              </span>
              <div className="hero__chip-body">
                <span className="hero__chip-label">Printing now</span>
                <strong>Aurelia dragon · 62%</strong>
                <span className="hero__bar" aria-hidden="true">
                  <i />
                </span>
              </div>
            </div>
  
            <div className="hero__chip hero__chip--rating">
              <Stars value={5} size={14} />
              <div>
                <strong>4.9 / 5</strong>
                <span>from 180+ makers</span>
              </div>
            </div>
          </Reveal>
        </div>
  
        <div className="marquee" aria-hidden="true">
          <div className="marquee__track">
            {[0, 1].map((copy) => (
              <div className="marquee__group" key={copy}>
                {MARQUEE_ITEMS.map((item) => (
                  <span className="marquee__item" key={item}>
                    <i className="marquee__dot" />
                    {item}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    );
}
export default Hero