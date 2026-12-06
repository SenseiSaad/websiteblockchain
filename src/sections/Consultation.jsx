import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, CircleAlert, Mail } from 'lucide-react'
import { consultation, site } from '../data/site'
import { Button } from '../components/Button'

const initial = { name: '', email: '', company: '', volume: '', message: '' }

function fieldError(field, value) {
  const trimmed = value.trim()
  if (field === 'name') {
    if (!trimmed) return 'Please add your name.'
    if (trimmed.length < 2) return 'That name looks too short.'
  }
  if (field === 'email') {
    if (!trimmed) return 'Please add a work email.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) return 'That address looks incomplete.'
  }
  if (field === 'volume' && !value) return 'Choose the closest range.'
  return ''
}

function validate(values) {
  const errors = {}
  for (const field of Object.keys(initial)) {
    const message = fieldError(field, values[field])
    if (message) errors[field] = message
  }
  return errors
}

export function Consultation() {
  const [form, setForm] = useState(initial)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const successRef = useRef(null)
  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    company: useRef(null),
    volume: useRef(null),
    message: useRef(null),
  }

  useEffect(() => {
    if (status === 'sent') successRef.current?.focus()
  }, [status])

  const update = (field) => (event) => {
    const value = event.target.value
    setForm((previous) => ({ ...previous, [field]: value }))
    if (errors[field]) setErrors((previous) => ({ ...previous, [field]: '' }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (status === 'sending') return

    const nextErrors = validate(form)
    setErrors(nextErrors)
    const firstInvalid = Object.keys(nextErrors)[0]
    if (firstInvalid) {
      fieldRefs[firstInvalid].current?.focus()
      return
    }

    setStatus('sending')
    try {
      if (consultation.endpoint) {
        const response = await fetch(consultation.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)
      } else {
        await new Promise((resolve) => setTimeout(resolve, 650))
      }
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setForm(initial)
    setErrors({})
    setStatus('idle')
    requestAnimationFrame(() => fieldRefs.name.current?.focus())
  }

  const inputClass = (field, extra = '') =>
    `mt-2 min-h-[48px] w-full rounded-control border bg-paper px-4 py-3 text-[15px] text-ink transition-colors duration-200 placeholder:text-muted ${
      errors[field] ? 'border-signal' : 'border-line hover:border-line-strong'
    } ${extra}`

  return (
    <section id="consultation" aria-labelledby="consultation-title" className="section-pad">
      <div className="shell">
        <div className="overflow-hidden rounded-card border border-line bg-surface lg:grid lg:grid-cols-12">
          <div className="on-panel bg-panel p-6 text-panel-text md:p-9 lg:col-span-5">
            <p className="eyebrow">Book a consultation</p>
            <h2
              id="consultation-title"
              className="display-lg mt-3 text-panel-text"
            >
              {consultation.title}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-panel-muted">
              {consultation.intro}
            </p>

            <ul className="mt-7 space-y-3">
              {consultation.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 text-[15px] text-panel-text">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border border-panel-line">
                    <Check className="h-4 w-4 text-signal-bright" aria-hidden="true" />
                  </span>
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t border-panel-line pt-5">
              <p className="text-[13px] text-panel-muted">Prefer email?</p>
              <a
                href={`mailto:${consultation.email}`}
                className="group mt-1 inline-flex min-h-[44px] items-center gap-2 text-[15px] text-panel-text underline decoration-panel-line underline-offset-4 transition-colors hover:decoration-signal-bright"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                {consultation.email}
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          <div className="p-6 md:p-9 lg:col-span-7">
            {status === 'sent' ? (
              <div
                ref={successRef}
                tabIndex={-1}
                role="status"
                className="flex min-h-[432px] flex-col items-start justify-center"
              >
                <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-paper">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-display text-[2.2rem] leading-none tracking-[-0.02em] text-ink">
                  Request received
                </h3>
                <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-muted">
                  Thanks{form.name ? `, ${form.name.trim().split(' ')[0]}` : ''}. We will
                  reply within one business day with a few times for a 20-minute call.
                </p>
                <button
                  type="button"
                  onClick={reset}
                  className="mt-8 inline-flex min-h-[44px] items-center rounded-control border border-line px-4 text-[14px] font-medium text-ink transition-colors hover:border-line-strong hover:bg-paper"
                >
                  Send another request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate aria-busy={status === 'sending'}>
                <div className="flex items-center justify-between gap-4">
                  <p className="text-[15px] font-medium text-ink">Tell us about your calls</p>
                  <p className="font-mono text-[12px] text-muted">20 min · video</p>
                </div>

                <div className="mt-6 grid gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="text-[14px] font-medium text-ink">
                      Name
                    </label>
                    <input
                      ref={fieldRefs.name}
                      id="name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={update('name')}
                      onBlur={() => setErrors((p) => ({ ...p, name: fieldError('name', form.name) }))}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      placeholder="Your name"
                      className={inputClass('name')}
                    />
                    {errors.name && (
                      <p id="name-error" className="mt-2 flex items-start gap-2 text-[13px] text-ink">
                        <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="text-[14px] font-medium text-ink">
                      Work email
                    </label>
                    <input
                      ref={fieldRefs.email}
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={update('email')}
                      onBlur={() => setErrors((p) => ({ ...p, email: fieldError('email', form.email) }))}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      placeholder="you@company.com"
                      className={inputClass('email')}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-2 flex items-start gap-2 text-[13px] text-ink">
                        <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="company" className="text-[14px] font-medium text-ink">
                      Company
                    </label>
                    <input
                      ref={fieldRefs.company}
                      id="company"
                      name="company"
                      type="text"
                      autoComplete="organization"
                      value={form.company}
                      onChange={update('company')}
                      placeholder="Company name"
                      className={inputClass('company')}
                    />
                  </div>

                  <div>
                    <label htmlFor="volume" className="text-[14px] font-medium text-ink">
                      Monthly calls
                    </label>
                    <div className="relative">
                      <select
                        ref={fieldRefs.volume}
                        id="volume"
                        name="volume"
                        required
                        value={form.volume}
                        onChange={update('volume')}
                        onBlur={() => setErrors((p) => ({ ...p, volume: fieldError('volume', form.volume) }))}
                        aria-invalid={Boolean(errors.volume)}
                        aria-describedby={errors.volume ? 'volume-error' : undefined}
                        className={`appearance-none pr-10 ${inputClass('volume')} ${
                          form.volume ? 'text-ink' : 'text-muted'
                        }`}
                      >
                        <option value="" disabled>
                          Select a range
                        </option>
                        {consultation.volumeOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-4 top-6 h-4 w-4 text-muted"
                        aria-hidden="true"
                      />
                    </div>
                    {errors.volume && (
                      <p id="volume-error" className="mt-2 flex items-start gap-2 text-[13px] text-ink">
                        <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        {errors.volume}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="message" className="text-[14px] font-medium text-ink">
                    What should the agent handle? <span className="text-muted">(optional)</span>
                  </label>
                  <textarea
                    ref={fieldRefs.message}
                    id="message"
                    name="message"
                    rows={3}
                    maxLength={1200}
                    value={form.message}
                    onChange={update('message')}
                    placeholder="After-hours appointment calls, rescheduling, insurance questions…"
                    className={`${inputClass('message')} resize-none`}
                  />
                </div>

                {status === 'error' && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-3 rounded-control border border-line-strong bg-paper px-4 py-3 text-[13px] leading-relaxed text-ink"
                  >
                    <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <p>
                      The request didn&rsquo;t go through. Try again, or email{' '}
                      <a href={`mailto:${site.email}`} className="underline underline-offset-2">
                        {site.email}
                      </a>
                      .
                    </p>
                  </div>
                )}

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <Button
                    type="submit"
                    withArrow={false}
                    disabled={status === 'sending'}
                    className="w-full sm:w-auto"
                  >
                    {status === 'sending' ? 'Sending…' : 'Request a consultation'}
                  </Button>
                  <p className="font-mono text-[12px] text-muted">No deck. No obligation.</p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}