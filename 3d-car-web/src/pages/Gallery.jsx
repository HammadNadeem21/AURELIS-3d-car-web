import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import CtaSection from '../components/CtaSection'
import Footer from '../components/Footer'
import { ArrowRight, ArrowUpRight, CloseIcon, MouseIcon } from '../components/Icons'
import Reveal from '../components/Reveal'
import { useApp } from '../context/AppContext'
import { PAINTS, PAINT_BY_ID } from '../data/content'

const COUNT = PAINTS.length
const pad = (value) => String(value).padStart(2, '0')

export default function Gallery() {
  const { setPaintId, openReserve } = useApp()
  const navigate = useNavigate()
  const [active, setActive] = useState(null)
  const open = active !== null
  const item = open ? PAINTS[active] : null

  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const triggerRefs = useRef([])
  const lastTrigger = useRef(0)

  const openAt = (index) => {
    lastTrigger.current = index
    setActive(index)
  }

  const close = () => setActive(null)

  const step = (direction) =>
    setActive((current) => (current === null ? current : (current + direction + COUNT) % COUNT))

  const previewInStudio = () => {
    if (!item) return
    setPaintId(item.id)
    setActive(null)
    navigate('/')
  }

  // Keyboard navigation, scroll lock and focus management for the lightbox.
  useEffect(() => {
    if (!open) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 60)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setActive(null)
        return
      }
      if (event.key === 'ArrowRight') {
        step(1)
        return
      }
      if (event.key === 'ArrowLeft') {
        step(-1)
        return
      }
      if (event.key !== 'Tab' || !dialogRef.current) return
      const focusable = dialogRef.current.querySelectorAll('button')
      if (!focusable.length) return
      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.clearTimeout(focusTimer)
      document.removeEventListener('keydown', onKeyDown)
      const index = lastTrigger.current
      window.setTimeout(() => triggerRefs.current[index]?.focus({ preventScroll: true }), 0)
    }
  }, [open])

  const bannerPaint = PAINT_BY_ID.titan ?? PAINTS[COUNT - 1]
  const bannerIndex = PAINTS.findIndex((paint) => paint.id === bannerPaint.id)

  return (
    <main>
      {/* ───────────────────── HERO ───────────────────── */}
      <section className="page-hero page-hero--gallery" data-nav-theme="dark">
        <div className="hero__grid" aria-hidden="true" />

        <div className="container page-hero__gallery-head">
          <Reveal as="p" className="eyebrow eyebrow--dark">
            <span className="pulse-dot" aria-hidden="true" />
            Gallery · Studio captures
          </Reveal>
          <div className="page-hero__gallery-row">
            <Reveal as="h1" className="page-hero__title" delay={70}>
              Six finishes.
              <br />
              <span>
                One obsession<i>.</i>
              </span>
            </Reveal>
            <Reveal className="page-hero__gallery-side" delay={140}>
              <p className="page-hero__lede">
                Every frame below was captured live in our Stuttgart studio — the same car, the same
                light, six very different characters.
              </p>
              <span className="page-hero__gallery-hint">
                <MouseIcon size={15} />
                Select a frame to enlarge · arrow keys to browse
              </span>
            </Reveal>
          </div>
        </div>

        <div className="container">
          <Reveal className="gallery__banner" delay={180}>
            <button
              type="button"
              className="gallery__banner-hit"
              onClick={() => openAt(bannerIndex)}
              aria-label={`Enlarge studio hero capture of the AURELIS GT in ${bannerPaint.name}`}
            >
              <img
                src="/renders/cta.jpg"
                alt={`AURELIS GT in ${bannerPaint.name} — studio hero capture`}
                width="1600"
                height="900"
                fetchpriority="high"
              />
              <span className="gallery__banner-meta">
                <i>Featured</i>
                {bannerPaint.name} · Studio hero
                <ArrowUpRight size={17} />
              </span>
            </button>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────── COLLECTION ───────────────────── */}
      <section className="section section--paper gallery" data-nav-theme="light">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal as="p" className="kicker kicker--ink">
                <span>01</span>
                <i aria-hidden="true" />
                The collection
              </Reveal>
              <Reveal as="h2" className="display section-head__title" delay={70}>
                Every finish,
                <br />
                <span className="display--soft">in the light.</span>
              </Reveal>
            </div>
            <Reveal as="p" className="section-head__copy" delay={150}>
              Each paint is applied by hand in up to fourteen layers, wet-sanded and polished until the
              surface reads like liquid. Open any frame to inspect it up close — or send it straight
              to the live 3D studio.
            </Reveal>
          </div>

          <div className="gallery__grid">
            {PAINTS.map((paint, index) => (
              <Reveal as="article" className="gallery-card" key={paint.id} delay={(index % 2) * 90}>
                <button
                  type="button"
                  className="gallery-card__hit"
                  onClick={() => openAt(index)}
                  aria-label={`Enlarge studio capture of the AURELIS GT in ${paint.name}`}
                  ref={(node) => {
                    triggerRefs.current[index] = node
                  }}
                >
                  <span className="gallery-card__media">
                    <img
                      src={`/renders/${paint.id}.jpg`}
                      alt={`AURELIS GT in ${paint.name}`}
                      loading="lazy"
                      width="1000"
                      height="700"
                    />
                  </span>
                  <span className="gallery-card__body">
                    <span className="gallery-card__index">{pad(index + 1)}</span>
                    <span className="gallery-card__name">
                      <strong>{paint.name}</strong>
                      <small>{paint.family}</small>
                    </span>
                    <span
                      className="gallery-card__chip"
                      style={{ background: paint.swatch }}
                      aria-hidden="true"
                    />
                    <span className="gallery-card__zoom" aria-hidden="true">
                      <ArrowUpRight size={16} />
                    </span>
                  </span>
                </button>
              </Reveal>
            ))}
          </div>

          <Reveal className="gallery__foot" delay={80}>
            <p>Want the numbers behind the pictures?</p>
            <div className="gallery__foot-links">
              <Link to="/specifications" className="text-link">
                View specifications
                <ArrowRight size={16} />
              </Link>
              <button type="button" className="text-link" onClick={openReserve}>
                Reserve your GT
                <ArrowUpRight size={16} />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="site-end" data-nav-theme="dark">
        <CtaSection variant="about" />
        <Footer />
      </div>

      {/* ───────────────────── LIGHTBOX ───────────────────── */}
      {item && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${item.name} — enlarged studio capture`}
          ref={dialogRef}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) close()
          }}
        >
          <button
            type="button"
            className="lightbox__close"
            aria-label="Close gallery"
            onClick={close}
            ref={closeRef}
          >
            <CloseIcon size={20} />
          </button>

          <figure className="lightbox__figure">
            <div className="lightbox__media">
              <img
                key={item.id}
                src={`/renders/${item.id}.jpg`}
                alt={`AURELIS GT in ${item.name}`}
                width="1000"
                height="700"
              />
              <button
                type="button"
                className="lightbox__nav lightbox__nav--prev"
                aria-label="Previous finish"
                onClick={() => step(-1)}
              >
                <ArrowRight size={20} />
              </button>
              <button
                type="button"
                className="lightbox__nav lightbox__nav--next"
                aria-label="Next finish"
                onClick={() => step(1)}
              >
                <ArrowRight size={20} />
              </button>
            </div>
            <figcaption className="lightbox__caption">
              <div className="lightbox__caption-main">
                <span className="lightbox__count">
                  {pad(active + 1)} / {pad(COUNT)} · {item.family}
                </span>
                <h2>{item.name}</h2>
                <p>{item.blurb}</p>
              </div>
              <button type="button" className="btn btn--accent" onClick={previewInStudio}>
                Preview in 3D studio
                <ArrowUpRight size={18} />
              </button>
            </figcaption>
          </figure>
        </div>
      )}
    </main>
  )
}
