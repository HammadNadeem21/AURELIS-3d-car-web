import { Link } from 'react-router-dom'
import CtaSection from '../components/CtaSection'
import Footer from '../components/Footer'
import { ArrowRight, ArrowUpRight, DiamondIcon } from '../components/Icons'
import Reveal from '../components/Reveal'
import Ticker from '../components/Ticker'
import { useApp } from '../context/AppContext'
import { SPEC_GROUPS, SPEC_HERO_STATS, TICKER_ITEMS } from '../data/content'

export default function Specifications() {
  const { openReserve } = useApp()

  return (
    <main>
      {/* ───────────────────── HERO ───────────────────── */}
      <section className="page-hero" data-nav-theme="dark">
        <div className="hero__grid" aria-hidden="true" />

        <div className="container page-hero__layout">
          <div className="page-hero__copy">
            <Reveal as="p" className="eyebrow eyebrow--dark">
              <span className="pulse-dot" aria-hidden="true" />
              Specifications · AURELIS GT
            </Reveal>

            <Reveal as="h1" className="page-hero__title" delay={70}>
              Every number,
              <br />
              <span>
                accounted for<i>.</i>
              </span>
            </Reveal>

            <Reveal as="p" className="page-hero__lede" delay={150}>
              One sheet for the whole car: three oil-cooled motors, an 800-volt structural battery
              and a carbon monocoque — measured, tested and signed off by the people who build it.
            </Reveal>

            <Reveal className="page-hero__actions" delay={220}>
              <button type="button" className="btn btn--accent btn--lg" onClick={openReserve}>
                Reserve your GT
                <ArrowUpRight size={19} />
              </button>
              <Link to="/gallery" className="btn btn--ghost btn--lg">
                View the gallery
                <ArrowRight size={18} />
              </Link>
            </Reveal>
          </div>

          <Reveal className="page-hero__media" delay={160}>
            <figure>
              <img
                src="/renders/titan.jpg"
                alt="AURELIS GT in Grigio Titan photographed in the Stuttgart studio"
                width="1000"
                height="700"
                fetchpriority="high"
              />
              <figcaption>
                <span>01</span>
                AURELIS GT · Grigio Titan · Studio capture
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="container">
          <div className="page-hero__stats">
            {SPEC_HERO_STATS.map((stat, index) => (
              <Reveal className="page-hero__stat" key={stat.label} delay={index * 80}>
                <strong>
                  {stat.value.toLocaleString('en-US', {
                    minimumFractionDigits: stat.decimals ?? 0,
                    maximumFractionDigits: stat.decimals ?? 0,
                  })}
                  <small>{stat.suffix}</small>
                </strong>
                <span>{stat.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Ticker items={TICKER_ITEMS} />

      {/* ───────────────────── TECHNICAL SHEET ───────────────────── */}
      <section className="section section--paper specs" data-nav-theme="light">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal as="p" className="kicker kicker--ink">
                <span>01</span>
                <i aria-hidden="true" />
                Technical sheet
              </Reveal>
              <Reveal as="h2" className="display section-head__title" delay={70}>
                The full sheet.
                <br />
                <span className="display--soft">Nothing hidden.</span>
              </Reveal>
            </div>
            <Reveal as="p" className="section-head__copy" delay={150}>
              Five chapters, one car. Every figure below describes the 2026 AURELIS GT First Edition
              as standard — there is no options list to decode and no fine print to chase.
            </Reveal>
          </div>

          <div className="specs__groups">
            {SPEC_GROUPS.map((group, index) => (
              <Reveal
                as="article"
                className="spec-group"
                id={`spec-${group.id}`}
                key={group.id}
                delay={(index % 3) * 70}
              >
                <header className="spec-group__head">
                  <span className="spec-group__index">{group.index}</span>
                  <h3>{group.title}</h3>
                  <p>{group.note}</p>
                </header>
                <dl className="spec-group__rows">
                  {group.rows.map((row) => (
                    <div className="spec-row" key={row.label}>
                      <dt>{row.label}</dt>
                      <dd>{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            ))}
          </div>

          <Reveal className="specs__foot" delay={80}>
            <p>
              * Manufacturer-estimated figures for the 2026 AURELIS GT First Edition. WLTP range and
              charging times are pending final homologation; specifications, equipment and
              availability may vary by market.
            </p>
            <div className="specs__foot-actions">
              <Link to="/contact" className="text-link">
                Talk to the concierge
                <ArrowUpRight size={16} />
              </Link>
              <Link to="/gallery" className="text-link">
                See every finish
                <ArrowRight size={16} />
              </Link>
            </div>
          </Reveal>

          <Reveal className="specs__note" delay={120}>
            <DiamondIcon size={15} />
            <p>
              Prefer to see it in the metal? Private viewings at the Stuttgart atelier are available
              Monday to Friday.
            </p>
            <Link to="/contact" className="text-link">
              Book a viewing
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      <div className="site-end" data-nav-theme="dark">
        <CtaSection variant="about" />
        <Footer />
      </div>
    </main>
  )
}
