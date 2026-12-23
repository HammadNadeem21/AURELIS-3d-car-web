import { Link } from 'react-router-dom'
import Footer from '../components/Footer'
import { ArrowUpRight, DiamondIcon } from '../components/Icons'
import Reveal from '../components/Reveal'
import { LEGAL_PAGES } from '../data/legal'

const pad = (value) => String(value).padStart(2, '0')

export default function Legal({ page = 'privacy' }) {
  const data = LEGAL_PAGES[page] ?? LEGAL_PAGES.privacy

  return (
    <main>
      {/* ───────────────────── HERO ───────────────────── */}
      <section className="page-hero page-hero--legal" data-nav-theme="dark">
        <div className="hero__grid" aria-hidden="true" />

        <div className="container page-hero__legal-inner">
          <Reveal as="p" className="eyebrow eyebrow--dark">
            <DiamondIcon size={13} />
            {data.kicker}
          </Reveal>
          <Reveal as="h1" className="page-hero__title page-hero__title--legal" delay={70}>
            {data.title[0]}
            <br />
            <span>
              {data.title[1]}
              <i>.</i>
            </span>
          </Reveal>
          <Reveal as="p" className="page-hero__lede page-hero__lede--legal" delay={140}>
            {data.lede}
          </Reveal>
          <Reveal className="legal__meta" delay={200}>
            <span>Last updated · {data.updated}</span>
            <span>
              {pad(data.sections.length)} sections · {data.readingTime}
            </span>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────── CONTENT ───────────────────── */}
      <section className="section section--paper legal" data-nav-theme="light">
        <div className="container legal__layout">
          <aside className="legal__aside" aria-label="On this page">
            <div className="legal__toc">
              <p className="eyebrow eyebrow--ink">
                <DiamondIcon size={13} />
                On this page
              </p>
              <nav>
                {data.sections.map((section, index) => (
                  <a key={section.id} href={`#${section.id}`}>
                    <span>{pad(index + 1)}</span>
                    {section.title}
                  </a>
                ))}
              </nav>
            </div>

            <div className="legal__aside-card">
              <p>Questions about this page?</p>
              <Link to="/contact" className="btn btn--ink btn--sm">
                Contact us
                <ArrowUpRight size={15} />
              </Link>
            </div>
          </aside>

          <div className="legal__content">
            {data.sections.map((section, index) => (
              <Reveal
                as="section"
                className="legal-block"
                id={section.id}
                key={section.id}
                delay={(index % 3) * 60}
              >
                <span className="legal-block__num">{pad(index + 1)}</span>
                <h2>{section.title}</h2>
                {section.body.map((item, itemIndex) =>
                  typeof item === 'string' ? (
                    <p key={itemIndex}>{item}</p>
                  ) : (
                    <ul key={itemIndex}>
                      {item.list.map((entry) => (
                        <li key={entry}>{entry}</li>
                      ))}
                    </ul>
                  ),
                )}
              </Reveal>
            ))}

            <Reveal className="legal__foot" delay={80}>
              <p>Also worth reading</p>
              <div className="legal__foot-links">
                {Object.entries(LEGAL_PAGES)
                  .filter(([key]) => key !== page)
                  .map(([key, entry]) => (
                    <Link key={key} to={`/${key}`} className="text-link">
                      {entry.kicker.split('· ')[1] ?? key}
                      <ArrowUpRight size={15} />
                    </Link>
                  ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      <div className="site-end" data-nav-theme="dark">
        <Footer />
      </div>
    </main>
  )
}
