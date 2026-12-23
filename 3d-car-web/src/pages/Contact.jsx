import { useState } from 'react'
import CtaSection from '../components/CtaSection'
import Footer from '../components/Footer'
import { ArrowRight, ArrowUpRight, CheckIcon, DiamondIcon } from '../components/Icons'
import Reveal from '../components/Reveal'
import { useApp } from '../context/AppContext'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const TOPICS = ['Reservation', 'Private viewing', 'Press & media', 'Careers', 'Something else']

const CHANNELS = [
  {
    label: 'Concierge',
    lines: ['concierge@aurelis.gt', '+49 711 1234 5670'],
    note: 'Mon–Fri · 09:00–18:00 CET',
    href: 'mailto:concierge@aurelis.gt',
  },
  {
    label: 'Atelier Stuttgart',
    lines: ['Königstraße 42', '70173 Stuttgart, Germany'],
    note: 'Private visits by appointment',
    href: null,
  },
  {
    label: 'Press & partnerships',
    lines: ['press@aurelis.gt'],
    note: 'Media kit and interviews on request',
    href: 'mailto:press@aurelis.gt',
  },
]

const FAQS = [
  {
    q: 'Can I visit the atelier?',
    a: 'Yes — visits are private and by appointment. Book a slot through the form or call the concierge, and a design specialist will walk you through the car, the finishes and the ordering process.',
  },
  {
    q: 'How do I reserve an AURELIS GT?',
    a: 'Use the reservation form — a fully refundable €2,500 deposit holds your build slot. Your specification is only finalised with the atelier once you have signed it off.',
  },
  {
    q: 'Do you deliver outside Europe?',
    a: 'We deliver across the EU, the UK, Switzerland, Norway and selected Middle East markets. Tell us where you are based and the concierge will confirm timing, taxes and paperwork.',
  },
  {
    q: 'How long is the waiting list?',
    a: '2026 allocation is open now, with first customer cars leaving the atelier this year. Depending on your specification, delivery is currently quoted at four to seven months from signed order.',
  },
]

const EMPTY_FORM = { name: '', email: '', topic: TOPICS[0], message: '' }

export default function Contact() {
  const { openReserve } = useApp()
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [reference, setReference] = useState('')

  const updateField = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Please tell us your name.'
    if (!EMAIL_RE.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.'
    if (form.message.trim().length < 10) nextErrors.message = 'Please add a little more detail (10 characters or more).'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const ref = `MSG-26-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
    try {
      const existing = JSON.parse(window.localStorage.getItem('aurelis-messages') || '[]')
      const record = {
        name: form.name.trim(),
        email: form.email.trim(),
        topic: form.topic,
        message: form.message.trim(),
        reference: ref,
        createdAt: new Date().toISOString(),
      }
      window.localStorage.setItem('aurelis-messages', JSON.stringify([...existing, record]))
    } catch {
      // Storage is optional — the confirmation still works without it.
    }
    setReference(ref)
    setStatus('submitted')
  }

  const resetForm = () => {
    setForm(EMPTY_FORM)
    setErrors({})
    setReference('')
    setStatus('idle')
  }

  return (
    <main>
      {/* ───────────────────── HERO ───────────────────── */}
      <section className="page-hero page-hero--compact" data-nav-theme="dark">
        <div className="hero__grid" aria-hidden="true" />

        <div className="container page-hero__layout">
          <div className="page-hero__copy">
            <Reveal as="p" className="eyebrow eyebrow--dark">
              <span className="pulse-dot" aria-hidden="true" />
              Contact · Concierge
            </Reveal>
            <Reveal as="h1" className="page-hero__title" delay={70}>
              Begin a
              <br />
              <span>
                conversation<i>.</i>
              </span>
            </Reveal>
            <Reveal as="p" className="page-hero__lede" delay={150}>
              Questions about the GT, a specification you have in mind or a private viewing at the
              atelier — a real person on our concierge team will answer, usually the same day.
            </Reveal>
          </div>

          <Reveal className="contact__hero-card" delay={170}>
            <p className="eyebrow eyebrow--dark">
              <DiamondIcon size={13} />
              At a glance
            </p>
            <ul>
              <li>
                <span>Reply time</span>
                <strong>Within one business day</strong>
              </li>
              <li>
                <span>Concierge hours</span>
                <strong>Mon–Fri · 09:00–18:00 CET</strong>
              </li>
              <li>
                <span>Atelier</span>
                <strong>Königstraße 42, Stuttgart</strong>
              </li>
              <li>
                <span>Languages</span>
                <strong>Deutsch · English · Italiano</strong>
              </li>
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ───────────────────── FORM + CHANNELS ───────────────────── */}
      <section className="section section--paper contact" data-nav-theme="light">
        <div className="container">
          <div className="contact__grid">
            <div className="contact__info">
              <Reveal as="p" className="kicker kicker--ink">
                <span>01</span>
                <i aria-hidden="true" />
                Talk to a person
              </Reveal>
              <Reveal as="h2" className="display contact__title" delay={70}>
                No bots.
                <br />
                <span className="display--soft">No call centre.</span>
              </Reveal>
              <Reveal as="p" className="contact__lead" delay={130}>
                Every enquiry is read by the team in Stuttgart. Whether you are ready to reserve or
                simply curious, we would rather have a proper conversation than send a brochure.
              </Reveal>

              <div className="contact__channels">
                {CHANNELS.map((channel, index) => (
                  <Reveal className="channel" key={channel.label} delay={160 + index * 70}>
                    <span className="channel__index">0{index + 1}</span>
                    <div className="channel__body">
                      <span className="channel__label">{channel.label}</span>
                      {channel.lines.map((line) =>
                        channel.href && line.includes('@') ? (
                          <a key={line} href={channel.href} className="channel__strong">
                            {line}
                          </a>
                        ) : (
                          <strong key={line}>{line}</strong>
                        ),
                      )}
                      <span className="channel__note">{channel.note}</span>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal className="contact-card" delay={140}>
              {status === 'submitted' ? (
                <div className="contact-success">
                  <span className="reserve-success__badge">
                    <CheckIcon size={26} />
                  </span>
                  <p className="eyebrow eyebrow--ink">
                    <DiamondIcon size={13} />
                    Message received
                  </p>
                  <h3 className="contact-success__title">
                    Thank you, {form.name.trim().split(' ')[0]}.
                  </h3>
                  <p className="contact-success__text">
                    Our concierge will reply to <strong>{form.email.trim()}</strong> within one
                    business day. For anything urgent, call{' '}
                    <a href="tel:+4971112345670">+49 711 1234 5670</a>.
                  </p>
                  <div className="reserve-success__spec">
                    <div>
                      <span>Reference</span>
                      <strong>{reference}</strong>
                    </div>
                    <div>
                      <span>Topic</span>
                      <strong>{form.topic}</strong>
                    </div>
                  </div>
                  <button type="button" className="btn btn--ink reserve-success__done" onClick={resetForm}>
                    Send another message
                    <ArrowUpRight size={18} />
                  </button>
                </div>
              ) : (
                <>
                  <p className="eyebrow eyebrow--ink">
                    <DiamondIcon size={13} />
                    Send a message
                  </p>
                  <h3 className="contact-card__title">How can we help?</h3>

                  <form className="contact-form" onSubmit={submit} noValidate>
                    <div className="contact-form__row">
                      <div className="field">
                        <label htmlFor="contact-name">Full name</label>
                        <input
                          id="contact-name"
                          type="text"
                          name="name"
                          autoComplete="name"
                          placeholder="Alexandra Meyer"
                          value={form.name}
                          onChange={(event) => updateField('name', event.target.value)}
                          aria-invalid={Boolean(errors.name)}
                          aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        />
                        {errors.name && (
                          <span id="contact-name-error" className="field__error">
                            {errors.name}
                          </span>
                        )}
                      </div>

                      <div className="field">
                        <label htmlFor="contact-email">Email address</label>
                        <input
                          id="contact-email"
                          type="email"
                          name="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={(event) => updateField('email', event.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        />
                        {errors.email && (
                          <span id="contact-email-error" className="field__error">
                            {errors.email}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="field">
                      <label htmlFor="contact-topic">What is it about?</label>
                      <select
                        id="contact-topic"
                        name="topic"
                        value={form.topic}
                        onChange={(event) => updateField('topic', event.target.value)}
                      >
                        {TOPICS.map((topic) => (
                          <option key={topic} value={topic}>
                            {topic}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="field">
                      <label htmlFor="contact-message">Your message</label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows="5"
                        placeholder="Tell us what you have in mind — a finish, a specification, a date for a viewing…"
                        value={form.message}
                        onChange={(event) => updateField('message', event.target.value)}
                        aria-invalid={Boolean(errors.message)}
                        aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      />
                      {errors.message && (
                        <span id="contact-message-error" className="field__error">
                          {errors.message}
                        </span>
                      )}
                    </div>

                    <button type="submit" className="btn btn--ink contact-form__submit">
                      Send message
                      <ArrowUpRight size={18} />
                    </button>

                    <p className="reserve-form__fine">
                      By submitting, you agree to be contacted by the AURELIS concierge. We never share
                      your details. Prefer to skip the form?{' '}
                      <button type="button" className="contact-form__inline" onClick={openReserve}>
                        Reserve your GT
                        <ArrowRight size={13} />
                      </button>
                    </p>
                  </form>
                </>
              )}
            </Reveal>
          </div>

          {/* ───────────────────── FAQ ───────────────────── */}
          <div className="contact__faq">
            <div className="contact__faq-head">
              <Reveal as="p" className="kicker kicker--ink">
                <span>02</span>
                <i aria-hidden="true" />
                Before you write
              </Reveal>
              <Reveal as="h2" className="display contact__faq-title" delay={70}>
                Quick answers.
              </Reveal>
            </div>
            <div className="faq">
              {FAQS.map((faq, index) => (
                <Reveal as="details" className="faq__item" key={faq.q} delay={(index % 3) * 70}>
                  <summary>
                    {faq.q}
                    <i aria-hidden="true" />
                  </summary>
                  <p>{faq.a}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="site-end" data-nav-theme="dark">
        <CtaSection variant="about" />
        <Footer />
      </div>
    </main>
  )
}
