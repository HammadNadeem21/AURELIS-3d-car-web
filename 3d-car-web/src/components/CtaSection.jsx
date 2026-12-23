import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import { ArrowRight, ArrowUpRight, DiamondIcon } from './Icons'
import Reveal from './Reveal'

const PERKS = [
  {
    number: '01',
    title: 'Priority build slot',
    text: 'The first 200 reservations receive a numbered First Edition plaque and a private specification session.',
  },
  {
    number: '02',
    title: 'Atelier handover',
    text: 'Collect your GT beneath the lights of Stuttgart, or arrange white-glove delivery to your door.',
  },
  {
    number: '03',
    title: 'Ownership, considered',
    text: 'Eight-year battery warranty, three years of complimentary servicing and a day on track with our drivers.',
  },
]

export default function CtaSection({ variant = 'home' }) {
  const { openReserve } = useApp()
  const isHome = variant === 'home'

  return (
    <section className={`cta ${isHome ? 'cta--home' : 'cta--about'}`} data-nav-theme="dark">
      {isHome && (
        <div className="cta__visual" aria-hidden="true">
          <img src="/renders/cta.jpg" alt="" loading="lazy" />
          <div className="cta__visual-fade" />
        </div>
      )}
      <div className="container cta__inner">
        <Reveal className="cta__copy">
          <p className="eyebrow eyebrow--dark">
            <DiamondIcon size={13} />
            {isHome ? 'Your place in the story' : 'Experience it in person'}
          </p>
          <h2 className="cta__title">
            {isHome ? (
              <>
                The road is waiting.
                <br />
                <span>Reserve your GT.</span>
              </>
            ) : (
              <>
                See it in the metal.
                <br />
                <span>Book a private viewing.</span>
              </>
            )}
          </h2>
          <p className="cta__lead">
            {isHome
              ? 'Reservations for the 2026 AURELIS GT are now open. A fully refundable €2,500 deposit holds your place in the build queue — our concierge handles the rest.'
              : 'Join us at the Stuttgart atelier for a private walkaround of the AURELIS GT. One of our design specialists will guide you through every finish, material and detail.'}
          </p>
          <div className="cta__actions">
            <button type="button" className="btn btn--accent btn--lg" onClick={openReserve}>
              {isHome ? 'Reserve your GT' : 'Book a private viewing'}
              <ArrowUpRight size={19} />
            </button>
            <Link to={isHome ? '/about' : '/'} className="btn btn--ghost btn--lg">
              {isHome ? 'Explore the marque' : 'Explore the GT'}
              <ArrowRight size={18} />
            </Link>
          </div>
        </Reveal>

        <div className="cta__perks">
          {PERKS.map((perk, index) => (
            <Reveal className="cta-perk" key={perk.number} delay={100 + index * 90}>
              <span className="cta-perk__num">{perk.number}</span>
              <div>
                <h3>{perk.title}</h3>
                <p>{perk.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
