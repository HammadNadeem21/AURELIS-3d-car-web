import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { PAINTS } from '../data/content'
import { useApp } from '../context/AppContext'
import { ArrowUpRight, CheckIcon, CloseIcon, DiamondIcon } from './Icons'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function ReserveModal() {
  const { reserveOpen, closeReserve, paintId } = useApp()
  const [form, setForm] = useState({ name: '', email: '', paint: paintId })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const [reference, setReference] = useState('')
  const nameRef = useRef(null)
  const panelRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!reserveOpen) return
    setForm({ name: '', email: '', paint: paintId })
    setErrors({})
    setStatus('idle')
    setReference('')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reserveOpen])

  useEffect(() => {
    if (!reserveOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const focusTimer = window.setTimeout(() => {
      if (status === 'submitted') closeRef.current?.focus()
      else nameRef.current?.focus()
    }, 120)

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        closeReserve()
        return
      }
      if (event.key !== 'Tab' || !panelRef.current) return
      const focusable = panelRef.current.querySelectorAll(
        'button:not([disabled]), input:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
      )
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
    }
  }, [reserveOpen, status, closeReserve])

  if (!reserveOpen) return null

  const selectedPaint = PAINTS.find((paint) => paint.id === form.paint) ?? PAINTS[0]

  const updateField = (key, value) => {
    setForm((previous) => ({ ...previous, [key]: value }))
    if (errors[key]) setErrors((previous) => ({ ...previous, [key]: undefined }))
  }

  const submit = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (form.name.trim().length < 2) nextErrors.name = 'Please tell us your full name.'
    if (!EMAIL_RE.test(form.email.trim())) nextErrors.email = 'Please enter a valid email address.'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) return

    const ref = `AG-26-${Math.random().toString(36).slice(2, 6).toUpperCase()}`
    setReference(ref)
    try {
      const existing = JSON.parse(window.localStorage.getItem('aurelis-reservations') || '[]')
      const record = {
        ...form,
        name: form.name.trim(),
        email: form.email.trim(),
        reference: ref,
        createdAt: new Date().toISOString(),
      }
      window.localStorage.setItem('aurelis-reservations', JSON.stringify([...existing, record]))
    } catch {
      // Local storage is optional — the confirmation still works without it.
    }
    setStatus('submitted')
  }

  const content = (
    <div
      className="modal"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) closeReserve()
      }}
    >
      <div
        className="modal__panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="reserve-title"
        ref={panelRef}
      >
        <button
          type="button"
          className="modal__close"
          aria-label="Close reservation form"
          onClick={closeReserve}
          ref={closeRef}
        >
          <CloseIcon size={20} />
        </button>

        {status === 'submitted' ? (
          <div className="reserve-success">
            <span className="reserve-success__badge">
              <CheckIcon size={26} />
            </span>
            <p className="eyebrow eyebrow--ink">
              <DiamondIcon size={13} />
              Reservation received
            </p>
            <h2 id="reserve-title" className="reserve-success__title">
              Your request is in, {form.name.trim().split(' ')[0]}.
            </h2>
            <p className="reserve-success__text">
              A private client advisor will contact you at <strong>{form.email.trim()}</strong> within one
              business day to finalise your specification and build slot.
            </p>
            <div className="reserve-success__spec">
              <div>
                <span>Reference</span>
                <strong>{reference}</strong>
              </div>
              <div>
                <span>Preferred exterior</span>
                <strong>
                  <i style={{ background: selectedPaint.swatch }} />
                  {selectedPaint.name}
                </strong>
              </div>
            </div>
            <button type="button" className="btn btn--ink reserve-success__done" onClick={closeReserve}>
              Back to the studio
              <ArrowUpRight size={18} />
            </button>
          </div>
        ) : (
          <>
            <p className="eyebrow eyebrow--ink">
              <DiamondIcon size={13} />
              Private reservation · 2026 allocation
            </p>
            <h2 id="reserve-title" className="modal__title">
              Reserve your AURELIS GT.
            </h2>
            <p className="modal__lead">
              A fully refundable <strong>€2,500</strong> deposit secures your build slot. Nothing is committed
              until your specification is signed off with our atelier.
            </p>

            <form className="reserve-form" onSubmit={submit} noValidate>
              <div className="field">
                <label htmlFor="reserve-name">Full name</label>
                <input
                  id="reserve-name"
                  type="text"
                  autoComplete="name"
                  placeholder="Alexandra Meyer"
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? 'reserve-name-error' : undefined}
                  ref={nameRef}
                />
                {errors.name && (
                  <span id="reserve-name-error" className="field__error">
                    {errors.name}
                  </span>
                )}
              </div>

              <div className="field">
                <label htmlFor="reserve-email">Email address</label>
                <input
                  id="reserve-email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? 'reserve-email-error' : undefined}
                />
                {errors.email && (
                  <span id="reserve-email-error" className="field__error">
                    {errors.email}
                  </span>
                )}
              </div>

              <fieldset className="field field--paint">
                <legend>
                  Preferred exterior <span>{selectedPaint.name}</span>
                </legend>
                <div className="paint-picker">
                  {PAINTS.map((paint) => (
                    <button
                      key={paint.id}
                      type="button"
                      className={`paint-picker__swatch ${form.paint === paint.id ? 'is-selected' : ''}`}
                      style={{ '--swatch': paint.swatch }}
                      aria-label={paint.name}
                      aria-pressed={form.paint === paint.id}
                      title={paint.name}
                      onClick={() => updateField('paint', paint.id)}
                    />
                  ))}
                </div>
              </fieldset>

              <button type="submit" className="btn btn--ink reserve-form__submit">
                Request reservation
                <ArrowUpRight size={18} />
              </button>
              <p className="reserve-form__fine">
                By submitting, you agree to be contacted by the AURELIS concierge. We never share your details.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  )

  return createPortal(content, document.body)
}
