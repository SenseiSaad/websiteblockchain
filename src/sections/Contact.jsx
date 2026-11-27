import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, CircleAlert, Github, Linkedin, Mail } from 'lucide-react'
import { contact } from '../data/services'
import { profile } from '../data/profile'
import { Button } from '../components/Button'

const initialForm = { name: '', email: '', projectType: '', message: '' }

function fieldError(field, value) {
  const trimmed = value.trim()
  if (field === 'name') {
    if (!trimmed) return 'Please add your name.'
    if (trimmed.length < 2) return 'That name looks too short.'
  }
  if (field === 'email') {
    if (!trimmed) return 'Please add an email address.'
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) return 'That address looks incomplete.'
  }
  if (field === 'projectType' && !value) return 'Choose the closest match.'
  if (field === 'message') {
    if (!trimmed) return 'Tell me a little about the project.'
    if (trimmed.length < 10) return 'A sentence or two is enough.'
  }
  return ''
}

function validate(values) {
  const errors = {}
  for (const field of Object.keys(initialForm)) {
    const message = fieldError(field, values[field])
    if (message) errors[field] = message
  }
  return errors
}

const socials = [
  { href: profile.socials.github, label: 'GitHub', icon: Github },
  { href: profile.socials.linkedin, label: 'LinkedIn', icon: Linkedin },
  { href: `mailto:${profile.email}`, label: 'Email', icon: Mail },
]

export function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle')
  const successRef = useRef(null)
  const fieldRefs = {
    name: useRef(null),
    email: useRef(null),
    projectType: useRef(null),
    message: useRef(null),
  }

  const update = (field) => (event) => {
    const value = event.target.value
    setForm((previous) => ({ ...previous, [field]: value }))
    if (errors[field]) setErrors((previous) => ({ ...previous, [field]: '' }))
  }

  const validateField = (field) => () => {
    setErrors((previous) => ({
      ...previous,
      [field]: fieldError(field, form[field]),
    }))
  }

  // Move focus to the confirmation so the change is announced and reachable.
  useEffect(() => {
    if (status === 'sent') successRef.current?.focus()
  }, [status])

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
      if (contact.endpoint) {
        // Production: point contact.endpoint at Formspree or EmailJS.
        const response = await fetch(contact.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(form),
        })
        if (!response.ok) throw new Error(`Request failed: ${response.status}`)
      } else {
        // Demo mode — validate and show the success state without a backend.
        await new Promise((resolve) => setTimeout(resolve, 650))
      }
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const reset = () => {
    setForm(initialForm)
    setErrors({})
    setStatus('idle')
    requestAnimationFrame(() => fieldRefs.name.current?.focus())
  }

  const inputClass = (field, extra = '') =>
    `mt-2 min-h-[48px] w-full rounded-field border bg-bg px-4 py-3 text-[15px] text-ink transition-colors duration-200 placeholder:text-muted ${
      errors[field] ? 'border-ink' : 'border-line hover:border-line-strong'
    } ${extra}`

  return (
    <section id="contact" aria-labelledby="contact-title" className="section-pad">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <p className="flex items-center gap-2 text-[13px] text-muted">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink" />
              {profile.availabilityNote}
            </p>

            <h2
              id="contact-title"
              className="mt-5 font-display text-[clamp(2.5rem,5vw,4rem)] leading-[1.02] tracking-[-0.03em] text-ink"
            >
              {contact.title}
            </h2>

            <p className="measure-tight mt-5 text-[15px] leading-relaxed text-muted">
              {contact.intro}
            </p>

            <a
              href={`mailto:${profile.email}`}
              className="group mt-7 inline-flex min-h-[44px] items-center gap-2 text-[16px] text-ink underline decoration-line-strong decoration-1 underline-offset-4 transition-colors duration-200 hover:decoration-ink"
            >
              {profile.email}
              <ArrowUpRight
                className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>

            <div className="mt-8 border-t border-line pt-5">
              <p className="text-[13px] text-muted">Elsewhere</p>
              <ul className="mt-2 flex flex-col">
                {socials.map(({ href, label, icon: Icon }) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="group inline-flex min-h-[44px] items-center gap-2 text-[14px] text-muted transition-colors duration-200 hover:text-ink"
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                      {label}
                      <ArrowUpRight
                        className="h-4 w-4 opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7">
            <div className="rounded-card border border-line bg-surface p-5 sm:p-7">
              {status === 'sent' ? (
                <div
                  ref={successRef}
                  tabIndex={-1}
                  role="status"
                  className="flex min-h-[432px] flex-col items-start justify-center"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-line bg-bg">
                    <Check className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 font-display text-[2.2rem] leading-none tracking-[-0.02em] text-ink">
                    Message sent
                  </h3>
                  <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-muted">
                    Thanks{form.name ? `, ${form.name.trim().split(' ')[0]}` : ''}. I reply
                    within one business day, usually sooner. If it is urgent, email me
                    directly.
                  </p>
                  <button
                    type="button"
                    onClick={reset}
                    className="mt-8 inline-flex min-h-[44px] items-center gap-2 rounded-field border border-line px-4 text-[13px] font-medium text-ink transition-colors duration-200 hover:border-line-strong hover:bg-elevated"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate aria-busy={status === 'sending'}>
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="text-[13px] font-medium text-ink"
                      >
                        Name
                      </label>
                      <input
                        ref={fieldRefs.name}
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={update('name')}
                        onBlur={validateField('name')}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your name"
                        className={inputClass('name')}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-2 flex items-start gap-2 text-[12px] leading-snug text-ink"
                        >
                          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="text-[13px] font-medium text-ink"
                      >
                        Email
                      </label>
                      <input
                        ref={fieldRefs.email}
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={update('email')}
                        onBlur={validateField('email')}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@company.com"
                        className={inputClass('email')}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-2 flex items-start gap-2 text-[12px] leading-snug text-ink"
                        >
                          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-type"
                      className="text-[13px] font-medium text-ink"
                    >
                      Project type
                    </label>
                    <div className="relative">
                      <select
                        ref={fieldRefs.projectType}
                        id="contact-type"
                        name="projectType"
                        required
                        value={form.projectType}
                        onChange={update('projectType')}
                        onBlur={validateField('projectType')}
                        aria-invalid={Boolean(errors.projectType)}
                        aria-describedby={errors.projectType ? 'contact-type-error' : undefined}
                        className={`appearance-none pr-10 ${inputClass('projectType')} ${
                          form.projectType ? 'text-ink' : 'text-muted'
                        }`}
                      >
                        <option value="" disabled>
                          Select a project type
                        </option>
                        {contact.projectTypes.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-4 top-6 h-4 w-4 text-muted"
                        aria-hidden="true"
                      />
                    </div>
                    {errors.projectType && (
                      <p
                        id="contact-type-error"
                        className="mt-2 flex items-start gap-2 text-[12px] leading-snug text-ink"
                      >
                        <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        {errors.projectType}
                      </p>
                    )}
                  </div>

                  <div className="mt-5">
                    <div className="flex items-baseline justify-between gap-4">
                      <label
                        htmlFor="contact-message"
                        className="text-[13px] font-medium text-ink"
                      >
                        Message
                      </label>
                      <span className="font-mono text-[12px] tabular-nums text-muted">
                        {form.message.length}/1200
                      </span>
                    </div>
                    <textarea
                      ref={fieldRefs.message}
                      id="contact-message"
                      name="message"
                      rows={5}
                      maxLength={1200}
                      required
                      value={form.message}
                      onChange={update('message')}
                      onBlur={validateField('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'contact-message-error' : undefined}
                      placeholder="What are you building, and when does it need to be live?"
                      className={`${inputClass('message')} resize-none`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-2 flex items-start gap-2 text-[12px] leading-snug text-ink"
                      >
                        <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                        {errors.message}
                      </p>
                    )}
                  </div>

                  {status === 'error' && (
                    <div
                      role="alert"
                      className="mt-5 flex items-start gap-3 rounded-field border border-line-strong bg-elevated px-4 py-3 text-[12px] leading-relaxed text-ink"
                    >
                      <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <p>
                        The message didn&rsquo;t go through. Try again, or email{' '}
                        <a href={`mailto:${profile.email}`} className="underline underline-offset-2">
                          {profile.email}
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
                      {status === 'sending' ? 'Sending…' : 'Send message'}
                    </Button>
                    <p className="text-[12px] text-muted">Usually replies within one day</p>
                  </div>

                  <p className="mt-4 text-[12px] leading-relaxed text-muted">
                    Your details are only used to reply. No lists, no forwarding.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}