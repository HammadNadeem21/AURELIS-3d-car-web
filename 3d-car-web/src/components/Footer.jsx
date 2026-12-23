import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, BrandMark } from './Icons'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Footer() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')

  const jump = (event, path, id) => {
    event.preventDefault()
    const scrollToTarget = () => {
      if (!id) {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
    if (pathname !== path) {
      navigate(path)
      window.setTimeout(scrollToTarget, 180)
    } else {
      scrollToTarget()
    }
  }

  const submitNewsletter = (event) => {
    event.preventDefault()
    if (!EMAIL_RE.test(email.trim())) {
      setStatus('error')
      return
    }
    setStatus('success')
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__top">
          <div className="site-footer__brand">
            <Link to="/" className="brand brand--footer" aria-label="AURELIS — home">
              <BrandMark size={24} className="brand__mark" />
              <span className="brand__word">AURELIS</span>
              <span className="brand__model">GT</span>
            </Link>
            <p className="site-footer__pitch">
              The art of forward motion. An all-electric grand tourer, drawn by air and finished by hand in Stuttgart.
            </p>

            <form className="newsletter" onSubmit={submitNewsletter} noValidate>
              <label htmlFor="newsletter-email" className="newsletter__label">
                The AURELIS journal
              </label>
              <div className={`newsletter__field ${status === 'error' ? 'has-error' : ''}`}>
                <input
                  id="newsletter-email"
                  type="email"
                  name="email"
                  placeholder="Your email address"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value)
                    if (status !== 'idle') setStatus('idle')
                  }}
                  aria-invalid={status === 'error'}
                  aria-describedby="newsletter-hint"
                />
                <button type="submit" aria-label="Subscribe to the journal">
                  <ArrowRight size={18} />
                </button>
              </div>
              <p
                id="newsletter-hint"
                className={`newsletter__hint newsletter__hint--${status}`}
                role="status"
              >
                {status === 'error' && 'Please enter a valid email address.'}
                {status === 'success' && 'You’re on the list. Watch your inbox for the first dispatch.'}
                {status === 'idle' && 'Occasional stories from the atelier. No noise, ever.'}
              </p>
            </form>
          </div>

          <div className="site-footer__columns">
            <div className="site-footer__col">
              <h3>The GT</h3>
              <a href="/#overview" onClick={(event) => jump(event, '/', 'overview')}>
                Philosophy
              </a>
              <a href="/#design" onClick={(event) => jump(event, '/', 'design')}>
                Design
              </a>
              <a href="/#performance" onClick={(event) => jump(event, '/', 'performance')}>
                Performance
              </a>
              <a href="/#collection" onClick={(event) => jump(event, '/', 'collection')}>
                The collection
              </a>
              <Link to="/specifications">Full specifications</Link>
            </div>
            <div className="site-footer__col">
              <h3>Marque</h3>
              <Link to="/about">About AURELIS</Link>
              <a href="/about#story" onClick={(event) => jump(event, '/about', 'story')}>
                Our story
              </a>
              <a href="/about#milestones" onClick={(event) => jump(event, '/about', 'milestones')}>
                Milestones
              </a>
              <a href="/about#values" onClick={(event) => jump(event, '/about', 'values')}>
                The AURELIS way
              </a>
              <Link to="/gallery">Gallery</Link>
            </div>
            <div className="site-footer__col site-footer__col--contact">
              <h3>Atelier</h3>
              <p>
                Aurelis Automobil GmbH
                <br />
                Königstraße 42
                <br />
                70173 Stuttgart, Germany
              </p>
              <a href="mailto:concierge@aurelis.gt">concierge@aurelis.gt</a>
              <a href="tel:+4971112345670">+49 711 1234 5670</a>
              <Link to="/contact">Contact &amp; visits</Link>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <span>© 2026 Aurelis Automobil GmbH. All rights reserved.</span>
          <span className="site-footer__legal">
            <Link to="/privacy">Privacy</Link>
            <i aria-hidden="true">·</i>
            <Link to="/terms">Terms</Link>
            <i aria-hidden="true">·</i>
            <Link to="/privacy#cookies">Cookies</Link>
            <i aria-hidden="true">·</i>
            <Link to="/imprint">Imprint</Link>
          </span>
          <button
            type="button"
            className="site-footer__top-button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            Back to top <span aria-hidden="true">↑</span>
          </button>
        </div>
      </div>

      <div className="site-footer__ghost" aria-hidden="true">
        AURELIS
      </div>
    </footer>
  )
}
