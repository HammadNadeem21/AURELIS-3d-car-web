import CarShowroom from '../components/CarShowroom'
import CountUp from '../components/CountUp'
import CtaSection from '../components/CtaSection'
import Footer from '../components/Footer'
import {
  BoltIcon,
  DiamondIcon,
  SteeringIcon,
} from '../components/Icons'
import Reveal from '../components/Reveal'
import Ticker from '../components/Ticker'
import { useApp } from '../context/AppContext'
import { ATELIER_STATS, PAINTS, PAINT_BY_ID, TIMELINE, VALUES } from '../data/content'

const HERITAGE_REQUEST = { view: 'heritage', nonce: 0 }

const ABOUT_TICKER = [
  'EST. 2012 — STUTTGART',
  '38 CRAFTSPEOPLE',
  '120 HOURS OF FINISHING',
  '14 PAINT LAYERS',
  '41 CLAY ITERATIONS',
  'ONE OBSESSION',
]

const STORY_STATS = [
  { value: 14, suffix: '', label: 'Years of obsession' },
  { value: 41, suffix: '', label: 'Clay model iterations' },
  { value: 3, suffix: '', label: 'Aerodynamic patents' },
  { value: 1, suffix: '', label: 'Uncompromising standard' },
]

export default function About() {
  const { paintId } = useApp()
  const paint = PAINT_BY_ID[paintId] ?? PAINTS[0]
  const valueIcons = [<SteeringIcon size={30} />, <BoltIcon size={30} />, <DiamondIcon size={28} />]

  return (
    <main>
      {/* ───────────────────── ABOUT HERO ───────────────────── */}
      <section className="about-hero" data-nav-theme="dark">
        <div className="about-hero__backdrop" aria-hidden="true" />
        <div className="hero__grid" aria-hidden="true" />

        <div className="container about-hero__layout">
          <div className="about-hero__copy">
            <Reveal as="p" className="eyebrow eyebrow--dark">
              <span className="pulse-dot" aria-hidden="true" />
              About AURELIS · Est. 2012
            </Reveal>

            <Reveal as="h1" className="about-hero__title" delay={70}>
              Beyond
              <br />
              the <span>machine<i>.</i></span>
            </Reveal>

            <Reveal as="p" className="about-hero__lede" delay={150}>
              We are a small team of engineers, designers and drivers who believe the electric era
              deserves a car you feel in your chest — not just in your commute.
            </Reveal>

            <Reveal className="about-hero__facts" delay={230}>
              <div>
                <span>Founded</span>
                <strong>2012</strong>
              </div>
              <div>
                <span>Home</span>
                <strong>Stuttgart</strong>
              </div>
              <div>
                <span>Atelier</span>
                <strong>38 hands</strong>
              </div>
            </Reveal>
          </div>

          <div className="about-hero__stage">
            <CarShowroom
              paintId={paintId}
              request={HERITAGE_REQUEST}
              autoRotate
              initialView="heritage"
              compact
            />
            <div className="stage-glow stage-glow--heritage" aria-hidden="true" />
            <div className="stage-meta">
              <span className="stage-meta__live">
                <i aria-hidden="true" />
                Atelier Stuttgart · Live 3D
              </span>
              <span className="stage-meta__hint">Drag to explore</span>
            </div>
            <div className="about-hero__caption">
              <span className="about-hero__caption-num">01</span>
              <p>
                The AURELIS GT in <strong>{paint.name}</strong> — shown from the rear three-quarter, where
                the light blade does its work.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Ticker items={ABOUT_TICKER} duration={42} />

      {/* ───────────────────────── STORY ───────────────────────── */}
      <section id="story" className="section section--paper about-story" data-nav-theme="light">
        <div className="container">
          <div className="about-story__grid">
            <div className="about-story__intro">
              <Reveal as="p" className="kicker kicker--ink">
                <span>01</span>
                <i aria-hidden="true" />
                Our story
              </Reveal>
              <Reveal as="h2" className="display about-story__title" delay={70}>
                It started with a sketch
                <br />
                <span className="display--soft">the wind refused to let go.</span>
              </Reveal>
            </div>

            <div className="about-story__body">
              <Reveal as="p" className="about-story__lead" delay={120}>
                In 2012, Jonas Aurel pinned a single line drawing to the wall of a rented garage in
                Stuttgart. It showed a low, wide grand tourer with no grille, no exhaust and no
                apologies.
              </Reveal>
              <Reveal as="p" delay={180}>
                The industry called it a thought experiment. Six designers, one borrowed wind tunnel and
                forty-one clay models later, it had a name: AURELIS. Not a tribute to the past, but a
                clear-eyed idea of what a grand tourer could become once the engine fell away.
              </Reveal>
              <Reveal as="p" delay={230}>
                Today, we remain deliberately small. Every GT is built in one atelier, by people who sign
                their work. We take the long way round on purpose — because the difference between good
                and unforgettable lives in the details nobody is supposed to notice.
              </Reveal>
            </div>
          </div>

          <Reveal className="about-story__quote" delay={100}>
            <span className="about-story__quote-mark" aria-hidden="true">
              “
            </span>
            <blockquote>
              We are not in the business of moving people from A to B. We are in the business of moving
              them forward.
            </blockquote>
            <footer>
              <strong>Jonas Aurel</strong>
              <span>Founder &amp; Chief Executive</span>
            </footer>
          </Reveal>

          <div className="about-story__nums">
            {STORY_STATS.map((stat, index) => (
              <Reveal className="story-num" key={stat.label} delay={index * 90}>
                <strong>
                  <CountUp end={stat.value} duration={1600} />
                  <small>{stat.suffix}</small>
                </strong>
                <span>{stat.label}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─────────────────────── MILESTONES ─────────────────────── */}
      <section id="milestones" className="section section--ink timeline" data-nav-theme="dark">
        <div className="timeline__glow" aria-hidden="true" />
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal as="p" className="kicker kicker--dark">
                <span>02</span>
                <i aria-hidden="true" />
                Milestones
              </Reveal>
              <Reveal as="h2" className="display section-head__title" delay={70}>
                Fourteen years.
                <br />
                <span className="perf__title-accent">One direction.</span>
              </Reveal>
            </div>
            <Reveal as="p" className="section-head__copy" delay={150}>
              From a single sketch to the first customer cars, every chapter of AURELIS has been written
              at the same pace: as fast as it takes to get it right.
            </Reveal>
          </div>

          <div className="timeline__track">
            {TIMELINE.map((item, index) => (
              <Reveal
                as="article"
                key={item.year}
                className={`timeline__item ${index === TIMELINE.length - 1 ? 'is-now' : ''}`}
                delay={index * 90}
              >
                <span className="timeline__dot" aria-hidden="true" />
                <span className="timeline__year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── VALUES ───────────────────────── */}
      <section id="values" className="section section--paper values" data-nav-theme="light">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal as="p" className="kicker kicker--ink">
                <span>03</span>
                <i aria-hidden="true" />
                The AURELIS way
              </Reveal>
              <Reveal as="h2" className="display section-head__title" delay={70}>
                Three principles.
                <br />
                <span className="display--soft">No exceptions.</span>
              </Reveal>
            </div>
            <Reveal as="p" className="section-head__copy" delay={150}>
              They hang on the wall of the atelier, next to the original 2012 sketch. Every decision —
              from the wiring loom to the sound of the door — is measured against them.
            </Reveal>
          </div>

          <div className="values__grid">
            {VALUES.map((value, index) => (
              <Reveal as="article" className="value-card" key={value.number} delay={index * 100}>
                <div className="value-card__top">
                  <span className="value-card__num">{value.number}</span>
                  <span className="value-card__icon" aria-hidden="true">
                    {valueIcons[index]}
                  </span>
                </div>
                <h3>{value.title}</h3>
                <p>{value.text}</p>
                <span className="value-card__tag">{value.tag}</span>
              </Reveal>
            ))}
          </div>

          <Reveal className="atelier">
            <div className="atelier__media">
              <img
                src={`/renders/${paint.id}.jpg`}
                alt={`AURELIS GT in ${paint.name} photographed in the studio`}
                loading="lazy"
                width="1000"
                height="700"
              />
              <span className="atelier__caption">
                <i aria-hidden="true" />
                Atelier 01 · Stuttgart
              </span>
            </div>

            <div className="atelier__content">
              <p className="eyebrow eyebrow--dark">
                <DiamondIcon size={13} />
                Inside the atelier
              </p>
              <h3>
                Built slowly.
                <br />
                <span>Felt instantly.</span>
              </h3>
              <p className="atelier__text">
                A single GT passes through more than forty pairs of hands. Paint is applied in fourteen
                layers, the carbon is laid by hand, and every car spends a full day under lights before
                it is signed off.
              </p>

              <div className="atelier__stats">
                {ATELIER_STATS.map((stat) => (
                  <div className="atelier__stat" key={stat.label}>
                    <strong>
                      <CountUp end={stat.value} duration={1700} />
                      <small>{stat.suffix}</small>
                    </strong>
                    <span>{stat.label}</span>
                  </div>
                ))}
              </div>

              <blockquote className="atelier__quote">
                “A car should feel inevitable — as if it could not have been drawn any other way.”
                <footer>
                  <strong>Elena Voss</strong>
                  <span>Chief Design Officer</span>
                </footer>
              </blockquote>
            </div>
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
