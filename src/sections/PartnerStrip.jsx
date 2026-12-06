import { partners, site } from '../data/site'

export function PartnerStrip() {
  return (
    <section
      aria-labelledby="stack-title"
      className="border-y border-line bg-surface"
    >
      <div className="shell py-8">
        <h2 id="stack-title" className="eyebrow">
          Built on the voice stack
        </h2>
        <div className="mt-5 grid gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-0">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="flex items-center gap-3 md:border-l md:border-line md:px-6 md:first:border-l-0 md:first:pl-0"
            >
              <PartnerMark type={partner.mark} />
              <div>
                <p className="text-[17px] font-semibold tracking-[-0.03em] text-ink">
                  {partner.name === 'Retell AI' ? (
                    <>
                      Retell <span className="font-normal text-muted">AI</span>
                    </>
                  ) : partner.name === 'ElevenLabs' ? (
                    <span className="lowercase">elevenlabs</span>
                  ) : partner.name === 'Twilio' ? (
                    <span className="lowercase">twilio</span>
                  ) : (
                    partner.name
                  )}
                </p>
                <p className="font-mono text-[12px] text-muted">{partner.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function PartnerMark({ type }) {
  if (type === 'ring') {
    return (
      <span
        aria-hidden="true"
        className="grid h-6 w-6 place-items-center rounded-full border border-ink"
      >
        <span className="h-1.5 w-1.5 rounded-full bg-ink" />
      </span>
    )
  }
  if (type === 'dot') {
    return <span aria-hidden="true" className="h-3 w-3 rounded-full bg-ink" />
  }
  if (type === 'spark') {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        aria-hidden="true"
        className="h-5 w-5 text-ink"
      >
        <path d="M12 4v16M4 12h16M6.3 6.3l11.4 11.4M17.7 6.3L6.3 17.7" />
      </svg>
    )
  }
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
      className="h-5 w-5 text-ink"
    >
      <path d="M8 7v10M12 4v16M16 8v8" />
    </svg>
  )
}