import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import CarShowroom from '../components/CarShowroom'
import CountUp from '../components/CountUp'
import CtaSection from '../components/CtaSection'
import Footer from '../components/Footer'
import {
  ArrowRight,
  ArrowUpRight,
  CheckIcon,
  DiamondIcon,
  MouseIcon,
  RotateIcon,
} from '../components/Icons'
import Reveal from '../components/Reveal'
import Ticker from '../components/Ticker'
import { useApp } from '../context/AppContext'
import {
  DIMENSIONS,
  HOME_MANIFESTO,
  PAINTS,
  PAINT_BY_ID,
  PERFORMANCE_STATS,
  STUDIO_VIEWS,
} from '../data/content'

function AeroArt() {
  return (
    <svg
      className="aero-art"
      viewBox="0 0 680 300"
      fill="none"
      role="img"
      aria-label="Airflow streaming over the silhouette of the AURELIS GT"
    >
      <defs>
        <linearGradient id="aeroCar" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#343c45" />
          <stop offset="0.45" stopColor="#181c21" />
          <stop offset="1" stopColor="#080a0c" />
        </linearGradient>
        <linearGradient id="aeroGlass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4b5764" />
          <stop offset="1" stopColor="#0d1014" />
        </linearGradient>
        <radialGradient id="aeroFloor" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#000000" stopOpacity="0.85" />
          <stop offset="1" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="aeroLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#d6ff4b" stopOpacity="0" />
          <stop offset="0.25" stopColor="#d6ff4b" />
          <stop offset="0.8" stopColor="#d6ff4b" />
          <stop offset="1" stopColor="#d6ff4b" stopOpacity="0" />
        </linearGradient>
      </defs>

      <ellipse cx="338" cy="266" rx="292" ry="20" fill="url(#aeroFloor)" />

      {/* Static flow guides */}
      <g stroke="#ffffff" strokeOpacity="0.08" strokeWidth="1">
        <path d="M0 80C100 80 152 62 232 62C304 62 334 96 390 102C444 108 484 120 544 142C602 162 644 158 700 148" />
        <path d="M0 116C92 116 152 98 232 90C294 84 334 102 394 120C454 138 502 152 562 162C620 172 660 168 700 162" />
        <path d="M0 152C82 152 132 136 192 132C262 128 322 144 382 158C452 174 522 186 592 186C632 186 670 182 700 178" />
        <path d="M0 226C70 226 112 234 162 246C244 266 362 270 462 260C542 252 612 240 700 234" />
      </g>

      {/* Moving flow highlights */}
      <g stroke="url(#aeroLine)" strokeWidth="1.8" strokeLinecap="round">
        <path
          className="aero-art__flow aero-art__flow--1"
          pathLength="1000"
          d="M0 80C100 80 152 62 232 62C304 62 334 96 390 102C444 108 484 120 544 142C602 162 644 158 700 148"
        />
        <path
          className="aero-art__flow aero-art__flow--2"
          pathLength="1000"
          d="M0 116C92 116 152 98 232 90C294 84 334 102 394 120C454 138 502 152 562 162C620 172 660 168 700 162"
        />
        <path
          className="aero-art__flow aero-art__flow--3"
          pathLength="1000"
          d="M0 152C82 152 132 136 192 132C262 128 322 144 382 158C452 174 522 186 592 186C632 186 670 182 700 178"
        />
        <path
          className="aero-art__flow aero-art__flow--4"
          pathLength="1000"
          d="M0 226C70 226 112 234 162 246C244 266 362 270 462 260C542 252 612 240 700 234"
        />
      </g>

      {/* Ground line */}
      <path d="M36 268H644" stroke="#ffffff" strokeOpacity="0.16" strokeWidth="1" strokeDasharray="3 7" />

      {/* Car silhouette */}
      <g>
        <path
          d="M110 230C108 210 118 190 144 182C172 168 200 160 236 148C270 126 308 112 352 110C390 108 418 118 444 140C470 146 504 160 530 172C550 180 564 194 566 212C566 224 556 230 542 232H110Z"
          fill="url(#aeroCar)"
          stroke="#ffffff"
          strokeOpacity="0.2"
          strokeWidth="1.2"
        />
        <path
          d="M262 146C292 122 322 112 356 112C386 112 410 122 432 142L456 168C420 160 372 154 326 152L262 146Z"
          fill="url(#aeroGlass)"
          stroke="#ffffff"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
        <path
          d="M148 183C198 164 252 148 310 128"
          stroke="#ffffff"
          strokeOpacity="0.32"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M468 154C504 166 534 182 552 204"
          stroke="#d6ff4b"
          strokeOpacity="0.55"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Door crease */}
        <path
          d="M286 174C330 178 388 178 438 170"
          stroke="#000000"
          strokeOpacity="0.55"
          strokeWidth="1.5"
        />
        <path d="M318 160V204" stroke="#000000" strokeOpacity="0.4" strokeWidth="1.2" />
        <rect x="336" y="182" width="34" height="4" rx="2" fill="#d6ff4b" fillOpacity="0.65" />

        {/* Front light */}
        <path d="M530 174L550 189" stroke="#ffffff" strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round" />
        {/* Rear light */}
        <path d="M116 186H142" stroke="#ff4a45" strokeWidth="3" strokeLinecap="round" />

        {/* Wheels */}
        {[
          { cx: 212, cy: 230 },
          { cx: 486, cy: 230 },
        ].map((wheel) => (
          <g key={wheel.cx}>
            <circle cx={wheel.cx} cy={wheel.cy} r="46" fill="#0a0d10" />
            <circle cx={wheel.cx} cy={wheel.cy} r="37" fill="#090b0d" stroke="#2d343b" strokeWidth="2.5" />
            <circle cx={wheel.cx} cy={wheel.cy} r="25" fill="#0c0f12" stroke="#929ba4" strokeWidth="3" />
            <g stroke="#b7c0c8" strokeWidth="2.2" strokeLinecap="round" strokeOpacity="0.75">
              <path d={`M${wheel.cx} ${wheel.cy - 23}V${wheel.cy + 23}`} />
              <path d={`M${wheel.cx - 20} ${wheel.cy - 11.5}L${wheel.cx + 20} ${wheel.cy + 11.5}`} />
              <path d={`M${wheel.cx + 20} ${wheel.cy - 11.5}L${wheel.cx - 20} ${wheel.cy + 11.5}`} />
            </g>
            <circle cx={wheel.cx} cy={wheel.cy} r="6" fill="#d6ff4b" />
            <circle
              cx={wheel.cx}
              cy={wheel.cy}
              r="41"
              stroke="#ffffff"
              strokeOpacity="0.09"
              strokeWidth="1"
            />
          </g>
        ))}
      </g>

      {/* Annotations */}
      <g fill="#ffffff" fillOpacity="0.42" fontSize="9.5" fontFamily="Manrope Variable, sans-serif" letterSpacing="1.3">
        <text x="36" y="46">LAMINAR FLOW</text>
        <text x="548" y="286">Cd 0.21</text>
      </g>
      <path d="M36 52H96" stroke="#ffffff" strokeOpacity="0.2" />
      <path d="M584 276H644" stroke="#ffffff" strokeOpacity="0.2" />
    </svg>
  )
}

function TailLightArt() {
  return (
    <svg className="tail-art" viewBox="0 0 560 300" fill="none" aria-hidden="true">
      <defs>
        <radialGradient id="tailBg" cx="50%" cy="54%" r="72%">
          <stop offset="0" stopColor="#2a1215" />
          <stop offset="0.5" stopColor="#0d0f12" />
          <stop offset="1" stopColor="#060708" />
        </radialGradient>
        <linearGradient id="tailPanel" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#20252b" />
          <stop offset="0.5" stopColor="#0e1114" />
          <stop offset="1" stopColor="#171b20" />
        </linearGradient>
        <linearGradient id="tailRed" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#ff7a6e" />
          <stop offset="0.2" stopColor="#ff2e2e" />
          <stop offset="0.5" stopColor="#ff554d" />
          <stop offset="0.8" stopColor="#ff2e2e" />
          <stop offset="1" stopColor="#ff7a6e" />
        </linearGradient>
        <filter id="tailGlow" x="-30%" y="-200%" width="160%" height="500%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="tailGlowWide" x="-40%" y="-300%" width="180%" height="700%">
          <feGaussianBlur stdDeviation="22" />
        </filter>
      </defs>

      <rect width="560" height="300" fill="url(#tailBg)" />

      {/* Studio floor reflection */}
      <path d="M0 252H560" stroke="#ffffff" strokeOpacity="0.1" />
      <ellipse cx="280" cy="256" rx="190" ry="12" fill="#ff2e2e" fillOpacity="0.13" filter="url(#tailGlowWide)" />

      {/* Rear haunch */}
      <path
        d="M106 196C136 148 180 122 232 114H328C380 122 424 148 454 196L436 226H124L106 196Z"
        fill="url(#tailPanel)"
        stroke="#ffffff"
        strokeOpacity="0.13"
      />
      <path
        d="M168 124C208 110 242 103 280 103C318 103 352 110 392 124"
        stroke="#ffffff"
        strokeOpacity="0.14"
        strokeWidth="1.2"
      />

      {/* Wide ambient glow */}
      <g className="tail-art__glow" filter="url(#tailGlowWide)" opacity="0.8">
        <path d="M120 190V168Q120 154 134 154H426Q440 154 440 168V190" stroke="#ff2a2a" strokeWidth="12" />
        <path d="M146 184H232M414 184H328" stroke="#ff2a2a" strokeWidth="8" />
      </g>

      {/* Crisp light signature */}
      <g className="tail-art__glow" filter="url(#tailGlow)" opacity="0.95">
        <path d="M120 190V168Q120 154 134 154H426Q440 154 440 168V190" stroke="url(#tailRed)" strokeWidth="7" />
        <path d="M146 184H232M414 184H328" stroke="url(#tailRed)" strokeWidth="5" />
      </g>
      <path
        d="M120 190V168Q120 154 134 154H426Q440 154 440 168V190"
        stroke="#ffe4df"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path d="M146 184H232M414 184H328" stroke="#ffd3cc" strokeWidth="1.6" strokeLinecap="round" />

      {/* Slash details */}
      <g stroke="#ff6b61" strokeWidth="2" strokeLinecap="round" opacity="0.8">
        <path d="M104 190L98 198M112 190L106 198" />
        <path d="M456 190L462 198M448 190L454 198" />
      </g>

      {/* Wordmark */}
      <text
        x="280"
        y="187"
        textAnchor="middle"
        fill="#ffffff"
        fillOpacity="0.58"
        fontSize="8.5"
        fontFamily="Sora Variable, sans-serif"
        fontWeight="600"
        letterSpacing="4.5"
      >
        AURELIS
      </text>

      {/* Diffuser */}
      <path d="M132 208H428L414 232H146L132 208Z" fill="#080a0c" stroke="#ffffff" strokeOpacity="0.1" />
      <g stroke="#ffffff" strokeOpacity="0.28" strokeWidth="1.2">
        <path d="M196 212V228M280 212V228M364 212V228" />
      </g>
    </svg>
  )
}

function PowerGauge() {
  const cx = 210
  const cy = 172
  const radius = 138
  const start = 150
  const range = 240

  const point = (angle, r) => {
    const rad = (angle * Math.PI) / 180
    return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)]
  }

  const ticks = Array.from({ length: 25 }, (_, index) => {
    const angle = start + (index / 24) * range
    const major = index % 4 === 0
    const [x1, y1] = point(angle, radius - 24)
    const [x2, y2] = point(angle, radius - (major ? 40 : 32))
    return { x1, y1, x2, y2, major, key: index }
  })

  const [needleX, needleY] = point(start + 0.86 * range, radius - 56)
  const [startX, startY] = point(start, radius)
  const [endX, endY] = point(start + range, radius)
  const [zeroX, zeroY] = point(start, radius + 26)
  const [maxX, maxY] = point(start + range, radius + 26)

  return (
    <svg className="gauge" viewBox="0 0 420 300" fill="none" role="img" aria-label="Power gauge showing 1,020 horsepower">
      <defs>
        <linearGradient id="gaugeStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8fae2f" />
          <stop offset="0.55" stopColor="#d6ff4b" />
          <stop offset="1" stopColor="#f2ffbd" />
        </linearGradient>
        <filter id="gaugeGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <circle cx={cx} cy={cy} r="112" stroke="#ffffff" strokeOpacity="0.05" />
      <circle cx={cx} cy={cy} r="82" stroke="#ffffff" strokeOpacity="0.045" strokeDasharray="2 6" />

      {/* Track */}
      <path
        d={`M${startX} ${startY} A${radius} ${radius} 0 1 1 ${endX} ${endY}`}
        stroke="#ffffff"
        strokeOpacity="0.1"
        strokeWidth="4"
        strokeLinecap="round"
      />
      {/* Value arc */}
      <path
        className="gauge__arc"
        d={`M${startX} ${startY} A${radius} ${radius} 0 1 1 ${endX} ${endY}`}
        pathLength="100"
        stroke="url(#gaugeStroke)"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="100 100"
        strokeDashoffset="14"
        filter="url(#gaugeGlow)"
      />

      {ticks.map((tick) => (
        <path
          key={tick.key}
          d={`M${tick.x1} ${tick.y1}L${tick.x2} ${tick.y2}`}
          stroke={tick.major ? '#d6ff4b' : '#ffffff'}
          strokeOpacity={tick.major ? 0.9 : 0.26}
          strokeWidth={tick.major ? 2 : 1}
          strokeLinecap="round"
        />
      ))}

      <text x={zeroX - 2} y={zeroY} fill="#ffffff" fillOpacity="0.45" fontSize="10" textAnchor="middle" letterSpacing="1.2">
        0
      </text>
      <text x={maxX + 4} y={maxY} fill="#ffffff" fillOpacity="0.45" fontSize="10" textAnchor="middle" letterSpacing="1.2">
        325
      </text>

      <g className="gauge__needle">
        <path d={`M${cx} ${cy} L${needleX} ${needleY}`} stroke="#d6ff4b" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx={needleX} cy={needleY} r="4.5" fill="#d6ff4b" />
      </g>
      <circle cx={cx} cy={cy} r="10" fill="#0a0c0e" stroke="#d6ff4b" strokeWidth="2" />
      <circle cx={cx} cy={cy} r="3" fill="#d6ff4b" />

      <text
        x={cx}
        y={cy - 22}
        textAnchor="middle"
        fill="#f5f3ee"
        fontSize="46"
        fontFamily="Sora Variable, sans-serif"
        fontWeight="600"
        letterSpacing="-2"
      >
        1,020
      </text>
      <text
        x={cx}
        y={cy + 32}
        textAnchor="middle"
        fill="#ffffff"
        fillOpacity="0.55"
        fontSize="10.5"
        letterSpacing="2.4"
      >
        HORSEPOWER · PEAK
      </text>
    </svg>
  )
}

export default function Home() {
  const { paintId, setPaintId, openReserve } = useApp()
  const [autoRotate, setAutoRotate] = useState(true)
  const [activeView, setActiveView] = useState(null)
  const [request, setRequest] = useState({ view: 'hero', nonce: 0 })
  const [hasInteracted, setHasInteracted] = useState(false)

  const paint = PAINT_BY_ID[paintId] ?? PAINTS[0]

  const handleInteract = useCallback(() => {
    setHasInteracted(true)
    setActiveView(null)
  }, [])

  const selectView = (view) => {
    setRequest((previous) => ({ view, nonce: previous.nonce + 1 }))
    setAutoRotate(false)
    setActiveView(view)
    setHasInteracted(true)
  }

  const toggleAutoRotate = () => {
    setAutoRotate((previous) => {
      const next = !previous
      if (next) setActiveView(null)
      return next
    })
  }

  const previewPaintFromCard = (nextPaint) => {
    setPaintId(nextPaint.id)
    setActiveView(null)
    setAutoRotate(true)
    setRequest((previous) => ({ view: 'hero', nonce: previous.nonce + 1 }))
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  return (
    <main>
      {/* ───────────────────────── HERO ───────────────────────── */}
      <section id="hero" className="hero" data-nav-theme="dark">
        <div className="hero__backdrop" aria-hidden="true" />
        <div className="hero__grid" aria-hidden="true" />

        <div className="container hero__layout">
          <div className="hero__copy">
            <div className="hero__main">
              <Reveal as="p" className="eyebrow eyebrow--dark hero__eyebrow">
                <span className="pulse-dot" aria-hidden="true" />
                AURELIS GT · All-electric grand tourer
              </Reveal>

              <Reveal as="h1" className="hero__title" delay={70}>
                The art of
                <br />
                <span>
                  motion<i>.</i>
                </span>
              </Reveal>

              <Reveal as="p" className="hero__lede" delay={150}>
                1,020 horsepower. 410 kilometres of range. And nothing between you and the road but
                intention.
              </Reveal>

              <Reveal className="hero__actions" delay={230}>
                <button type="button" className="btn btn--accent btn--lg" onClick={openReserve}>
                  Reserve your GT
                  <ArrowUpRight size={19} />
                </button>
                <Link to="/about" className="btn btn--ghost btn--lg">
                  Our story
                  <ArrowRight size={18} />
                </Link>
              </Reveal>
            </div>

            <Reveal className="hero__specs" delay={320}>
              {[
                { value: 1020, suffix: 'hp', label: 'Peak output' },
                { value: 2.1, suffix: 's', label: '0–100 km/h', decimals: 1 },
                { value: 410, suffix: 'km', label: 'WLTP range' },
              ].map((spec) => (
                <div className="hero-spec" key={spec.label}>
                  <strong>
                    <CountUp
                      end={spec.value}
                      decimals={spec.decimals ?? 0}
                      duration={1900}
                      startOnMount
                    />
                    <small>{spec.suffix}</small>
                  </strong>
                  <span>{spec.label}</span>
                </div>
              ))}
            </Reveal>
          </div>

          <div className="hero__stage">
            <CarShowroom
              paintId={paintId}
              request={request}
              autoRotate={autoRotate}
              initialView="hero"
              onInteract={handleInteract}
            />
            <div className="stage-glow" aria-hidden="true" />

            <div className="stage-meta">
              <span className="stage-meta__live">
                <i aria-hidden="true" />
                Live 3D studio
              </span>
              <span className={`stage-meta__hint ${hasInteracted ? 'is-quiet' : ''}`}>
                <MouseIcon size={15} />
                Drag to rotate · Scroll to zoom
              </span>
            </div>

            <div className="stage-console" role="group" aria-label="3D studio controls">
              <div className="console__group console__group--paint">
                <div className="console__paint-meta">
                  <span className="console__label">Exterior</span>
                  <span className="console__value" key={paint.id}>
                    {paint.name}
                  </span>
                </div>
                <div className="swatches" role="radiogroup" aria-label="Exterior paint">
                  {PAINTS.map((option) => {
                    const selected = option.id === paintId
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        aria-label={option.name}
                        title={option.name}
                        className={`swatch ${selected ? 'is-selected' : ''}`}
                        style={{ '--swatch': option.swatch }}
                        onClick={() => setPaintId(option.id)}
                      />
                    )
                  })}
                </div>
              </div>

              <span className="console__rule" aria-hidden="true" />

              <div className="console__group console__group--camera">
                <span className="console__label">Camera</span>
                <div className="console__camera">
                  <div className="segmented" role="group" aria-label="Camera angle">
                    {STUDIO_VIEWS.map((view) => (
                      <button
                        key={view.id}
                        type="button"
                        className={`segmented__btn ${activeView === view.id ? 'is-active' : ''}`}
                        aria-pressed={activeView === view.id}
                        onClick={() => selectView(view.id)}
                      >
                        {view.label}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    className={`orbit-toggle ${autoRotate ? 'is-active' : ''}`}
                    aria-pressed={autoRotate}
                    aria-label={autoRotate ? 'Pause auto-rotate' : 'Start auto-rotate'}
                    title={autoRotate ? 'Pause auto-rotate' : 'Start auto-rotate'}
                    onClick={toggleAutoRotate}
                  >
                    <RotateIcon size={17} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button type="button" className="hero__scroll" onClick={() => scrollTo('overview')}>
          <span>Scroll to discover</span>
          <i aria-hidden="true" />
        </button>
      </section>

      {/* ───────────────────── MANIFESTO ───────────────────── */}
      <section id="overview" className="section--paper overview" data-nav-theme="light">
        <Ticker duration={44} />
        <div className="container section">
          <div className="overview__head">
            <Reveal as="p" className="kicker kicker--ink">
              <span>01</span>
              <i aria-hidden="true" />
              The philosophy
            </Reveal>
            <Reveal as="h2" className="display overview__title" delay={70}>
              {HOME_MANIFESTO.titleA}
              <br />
              <span className="display--soft">{HOME_MANIFESTO.titleB}</span>
            </Reveal>
          </div>

          <div className="overview__grid">
            <Reveal as="p" className="overview__lead" delay={120}>
              {HOME_MANIFESTO.lead}
            </Reveal>
            <Reveal className="overview__body" delay={200}>
              <p>{HOME_MANIFESTO.body}</p>
              <div className="overview__signature">
                <div>
                  <strong>Jonas Aurel</strong>
                  <span>Founder &amp; Chief Executive</span>
                </div>
                <Link to="/about" className="text-link">
                  Read our story
                  <ArrowRight size={16} />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ───────────────────────── DESIGN ───────────────────────── */}
      <section id="design" className="section section--paper design" data-nav-theme="light">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal as="p" className="kicker kicker--ink">
                <span>02</span>
                <i aria-hidden="true" />
                Design
              </Reveal>
              <Reveal as="h2" className="display section-head__title" delay={70}>
                Sculpted by wind.
                <br />
                <span className="display--soft">Finished by hand.</span>
              </Reveal>
            </div>
            <Reveal as="p" className="section-head__copy" delay={150}>
              Every crease on the GT earns its place. Surfaces guide air where it is needed, then
              disappear into a single, seamless silhouette — a shape you recognise before you see the
              badge.
            </Reveal>
          </div>

          <div className="design__bento">
            <Reveal className="design-card design-card--aero">
              <div className="design-card__top">
                <span className="design-card__tag">Aerodynamics</span>
                <span className="design-card__metric">
                  Cd <strong>0.21</strong>
                </span>
              </div>
              <div className="design-card__art">
                <AeroArt />
              </div>
              <div className="design-card__body">
                <h3>Air, redirected.</h3>
                <p>
                  A flat underbody, active rear diffuser and flush glazing work as one system, smoothing
                  the wake and adding 62 kilometres of range at a cruise.
                </p>
              </div>
            </Reveal>

            <Reveal className="design-card design-card--light" delay={120}>
              <div className="design-card__visual">
                <TailLightArt />
              </div>
              <div className="design-card__body">
                <div className="design-card__top">
                  <span className="design-card__tag design-card__tag--ink">Light signature</span>
                  <span className="design-card__meta">Matrix LED · 1,024 px</span>
                </div>
                <h3>Seen once. Remembered always.</h3>
                <p>
                  A single 1.9-metre light blade wraps the rear, drawing the GT lower and wider. At night,
                  it is a signature. In daylight, a promise.
                </p>
              </div>
            </Reveal>
          </div>

          <div className="design__dims">
            {DIMENSIONS.map((dimension, index) => (
              <Reveal className="dim" key={dimension.label} delay={index * 80}>
                <span className="dim__label">{dimension.label}</span>
                <strong>
                  {dimension.value}
                  <small>{dimension.unit}</small>
                </strong>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────── PERFORMANCE ───────────────────── */}
      <section id="performance" className="section section--ink perf" data-nav-theme="dark">
        <div className="perf__glow" aria-hidden="true" />
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal as="p" className="kicker kicker--dark">
                <span>03</span>
                <i aria-hidden="true" />
                Performance
              </Reveal>
              <Reveal as="h2" className="display section-head__title" delay={70}>
                Quiet on the surface.
                <br />
                <span className="perf__title-accent">Violent underneath.</span>
              </Reveal>
            </div>
            <Reveal as="p" className="section-head__copy" delay={150}>
              Three oil-cooled motors, one structural battery and torque vectoring that thinks ten times
              faster than you can. The GT gathers pace the way weather gathers — silently, then all at
              once.
            </Reveal>
          </div>

          <div className="perf__stats">
            {PERFORMANCE_STATS.map((stat, index) => (
              <Reveal className="stat" key={stat.label} delay={index * 90}>
                <span className="stat__index">0{index + 1}</span>
                <div className="stat__value">
                  <CountUp
                    end={stat.value}
                    decimals={stat.decimals ?? 0}
                    duration={1900 + index * 120}
                  />
                  <small>{stat.suffix}</small>
                </div>
                <strong className="stat__label">{stat.label}</strong>
                <span className="stat__detail">{stat.detail}</span>
              </Reveal>
            ))}
          </div>

          <div className="perf__panel">
            <Reveal className="perf__panel-copy">
              <p className="eyebrow eyebrow--dark">
                <DiamondIcon size={13} />
                Power delivery
              </p>
              <h3>
                Three motors.
                <br />
                One nervous system.
              </h3>
              <p>
                A 108 kWh structural pack sits between the axles, feeding one motor up front and two at
                the rear. The result is instant, linear thrust — and a near-perfect 48:52 weight
                distribution.
              </p>
              <ul className="perf__list">
                <li>
                  <CheckIcon size={15} />
                  Torque vectoring, 100% rear-axle bias on demand
                </li>
                <li>
                  <CheckIcon size={15} />
                  Carbon-ceramic brakes, 410 mm front discs
                </li>
                <li>
                  <CheckIcon size={15} />
                  Rear-axle steering and adaptive air suspension
                </li>
              </ul>
            </Reveal>

            <Reveal className="perf__gauge" delay={130}>
              <PowerGauge />
            </Reveal>
          </div>

          <div className="perf__cells">
            {[
              { value: '108', unit: 'kWh', label: 'Structural battery', detail: 'Integrated into the carbon floor' },
              { value: '800', unit: 'V', label: 'Architecture', detail: 'SiC inverters, oil-cooled motors' },
              { value: '16', unit: 'min', label: '10–80% charge', detail: 'At up to 350 kW DC' },
            ].map((cell, index) => (
              <Reveal className="cell" key={cell.label} delay={index * 90}>
                <span className="cell__num">0{index + 1}</span>
                <div className="cell__value">
                  {cell.value}
                  <small>{cell.unit}</small>
                </div>
                <strong>{cell.label}</strong>
                <span>{cell.detail}</span>
              </Reveal>
            ))}
          </div>

          <Reveal className="perf__more" delay={80}>
            <Link to="/specifications" className="text-link text-link--light">
              See the full technical sheet
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────── COLLECTION ───────────────────── */}
      <section id="collection" className="section section--paper collection" data-nav-theme="light">
        <div className="container">
          <div className="section-head section-head--split">
            <div>
              <Reveal as="p" className="kicker kicker--ink">
                <span>04</span>
                <i aria-hidden="true" />
                The collection
              </Reveal>
              <Reveal as="h2" className="display section-head__title" delay={70}>
                Six expressions
                <br />
                of <span className="display--soft">intent.</span>
              </Reveal>
            </div>
            <Reveal className="section-head__copy" delay={150}>
              <p>
                Every finish is applied by hand in our Stuttgart paint shop — up to fourteen layers,
                wet-sanded and polished until the surface reads like liquid.
              </p>
              <span className="collection__hint">
                <MouseIcon size={15} />
                Choose a finish to preview it live in the 3D studio
              </span>
            </Reveal>
          </div>

          <div className="collection__grid">
            {PAINTS.map((option, index) => {
              const active = option.id === paintId
              return (
                <Reveal
                  as="article"
                  key={option.id}
                  className={`paint-card ${active ? 'is-active' : ''}`}
                  delay={(index % 3) * 90}
                >
                  <button
                    type="button"
                    className="paint-card__hit"
                    onClick={() => previewPaintFromCard(option)}
                    aria-label={`Preview ${option.name} on the AURELIS GT in the 3D studio`}
                    aria-pressed={active}
                  >
                    <div className="paint-card__media" style={{ '--paint': option.hex, '--swatch': option.swatch }}>
                      <img
                        src={`/renders/${option.id}.jpg`}
                        alt={`AURELIS GT in ${option.name}`}
                        loading="lazy"
                        width="1000"
                        height="700"
                      />
                      <span className="paint-card__num">0{index + 1}</span>
                      <span className="paint-card__state">{active ? 'In studio' : 'View in 3D'}</span>
                      <span className="paint-card__cta" aria-hidden="true">
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                    <div className="paint-card__body">
                      <div>
                        <h3>{option.name}</h3>
                        <span>{option.family}</span>
                      </div>
                      <span className="paint-card__chip" style={{ background: option.swatch }} aria-hidden="true" />
                    </div>
                  </button>
                </Reveal>
              )
            })}
          </div>

          <Reveal className="collection__more" delay={80}>
            <Link to="/gallery" className="text-link">
              Explore the full gallery
              <ArrowRight size={16} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────── CTA + FOOTER ───────────────────── */}
      <div className="site-end" data-nav-theme="dark">
        <CtaSection variant="home" />
        <Footer />
      </div>
    </main>
  )
}
