import { useCallback, useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { Mic, Phone, RotateCcw } from 'lucide-react'
import { voiceDemo, sections } from '../data/profile'
import { Button } from '../components/Button'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'

const STATUS_LABELS = {
  Ready: 'Standby',
  Listening: 'Listening',
  Speaking: 'Agent speaking',
  Complete: 'Call complete',
}

const bars = Array.from({ length: 40 }, (_, index) => 24 + Math.abs(Math.sin(index * 1.7)) * 62)

function Waveform({ active }) {
  return (
    <div
      aria-hidden="true"
      className={`flex h-12 items-center gap-[3px] ${active ? '' : 'wave-paused'}`}
    >
      {bars.map((height, index) => (
        <span
          key={index}
          className="wave-bar w-[3px] rounded-full bg-ink"
          style={{
            height: `${height}%`,
            animationDelay: `${(index % 9) * 0.08}s`,
            animationDuration: `${1.15 + (index % 5) * 0.09}s`,
          }}
        />
      ))}
    </div>
  )
}

/**
 * Types the scripted conversation. Kept in its own component so the per-
 * character renders don't touch the rest of the section.
 */
function CallTranscript({ started, reduce, onStatus }) {
  const lines = voiceDemo.lines
  const [lineIndex, setLineIndex] = useState(0)
  const [charCount, setCharCount] = useState(0)
  const [finished, setFinished] = useState(false)

  useEffect(() => {
    if (!started) return
    if (reduce) {
      setFinished(true)
      return
    }
    if (finished) return

    const line = lines[lineIndex]
    if (charCount < line.text.length) {
      const timer = setTimeout(
        () => setCharCount((count) => Math.min(line.text.length, count + 2)),
        26
      )
      return () => clearTimeout(timer)
    }

    const timer = setTimeout(() => {
      if (lineIndex < lines.length - 1) {
        setLineIndex((index) => index + 1)
        setCharCount(0)
      } else {
        setFinished(true)
      }
    }, 700)
    return () => clearTimeout(timer)
  }, [started, reduce, finished, lineIndex, charCount, lines])

  useEffect(() => {
    if (!started) return
    if (reduce || finished) {
      onStatus('Complete')
      return
    }
    onStatus(lines[lineIndex].speaker === 'agent' ? 'Speaking' : 'Listening')
  }, [started, reduce, finished, lineIndex, lines, onStatus])

  return (
    <div>
      {/* Visual transcript — typing is decorative, the full script is below. */}
      <div aria-hidden="true" className="border-t border-line">
        {lines.map((line, index) => {
          const visible = reduce || index <= lineIndex
          const current = !reduce && index === lineIndex && !finished
          const complete = reduce || index < lineIndex || finished
          const text = complete || reduce ? line.text : current ? line.text.slice(0, charCount) : line.text

          return (
            <div
              key={index}
              className={`grid grid-cols-[56px_1fr] gap-3 border-b border-line py-3.5 transition-opacity duration-500 ${
                visible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="pt-0.5 font-mono text-[9px] uppercase tracking-[0.09em] text-muted">
                {line.speaker === 'agent' ? 'Agent' : 'Caller'}
              </span>
              <p className="text-[13px] leading-relaxed text-ink">
                {text}
                {current && charCount < line.text.length && (
                  <span className="ml-0.5 inline-block h-3.5 w-px animate-pulse bg-ink align-middle" />
                )}
              </p>
            </div>
          )
        })}
      </div>

      <div className="sr-only">
        <h3>Sample call transcript</h3>
        <ol>
          {lines.map((line, index) => (
            <li key={index}>
              {line.speaker === 'agent' ? 'Agent' : 'Caller'}: {line.text}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

export function VoiceShowcase() {
  const sectionRef = useRef(null)
  const inView = useInView(sectionRef, { once: true, amount: 0.25 })
  const reduce = useReducedMotion()

  const [started, setStarted] = useState(false)
  const [status, setStatus] = useState('Ready')
  const [runId, setRunId] = useState(0)

  useEffect(() => {
    if (inView) setStarted(true)
  }, [inView])

  const handleStatus = useCallback((next) => setStatus(next), [])

  const replay = () => {
    setStatus('Ready')
    setStarted(true)
    setRunId((id) => id + 1)
  }

  const live = status === 'Listening' || status === 'Speaking'
  const statusLabel = STATUS_LABELS[status]
  const initials = voiceDemo.caller
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)

  return (
    <section
      ref={sectionRef}
      id="voice"
      aria-labelledby="voice-title"
      className="section-pad"
    >
      <div className="shell">
        <SectionHeading
          index={sections.voice.index}
          eyebrow={sections.voice.eyebrow}
          title={sections.voice.title}
          description={sections.voice.description}
          id="voice-title"
          action={
            <Button href="#contact" variant="ghost" size="sm">
              {sections.voice.cta}
            </Button>
          }
        />

        <Reveal delay={0.05}>
          <div className="mt-12 overflow-hidden rounded-card border border-line bg-surface md:mt-16">
            {/* Window bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 md:px-6">
              <div className="flex items-center gap-3">
                <span aria-hidden="true" className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full border border-line-strong" />
                  <span className="h-1.5 w-1.5 rounded-full border border-line-strong" />
                  <span className="h-1.5 w-1.5 rounded-full border border-line-strong" />
                </span>
                <p className="font-mono text-[9.5px] uppercase tracking-[0.11em] text-muted">
                  Inbound · {voiceDemo.business}
                </p>
              </div>

              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-2.5 py-1.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                <span
                  aria-hidden="true"
                  className={`relative h-1.5 w-1.5 rounded-full bg-ink text-ink ${
                    live ? 'status-dot' : ''
                  }`}
                />
                {statusLabel}
              </span>
            </div>

            <div className="grid lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-8 border-b border-line p-6 md:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
                <div>
                  <div className="flex items-center gap-4">
                    <div className="grid h-12 w-12 place-items-center rounded-full border border-line bg-bg font-display text-lg text-ink">
                      {initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-ink">{voiceDemo.caller}</p>
                      <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.09em] text-muted">
                        {voiceDemo.phone}
                      </p>
                    </div>
                  </div>

                  <div className="mt-8 rounded-field border border-line bg-bg p-4">
                    <div className="flex items-center justify-between">
                      <span className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.11em] text-muted">
                        <Mic className="h-3 w-3" aria-hidden="true" />
                        {statusLabel}
                      </span>
                      <span className="font-mono text-[10px] tabular-nums text-muted">
                        {voiceDemo.duration}
                      </span>
                    </div>

                    <div className="mt-4">
                      <Waveform active={status === 'Speaking'} />
                    </div>

                    <div className="mt-4 flex items-center justify-between border-t border-line pt-3">
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted">
                        Agent audio
                      </span>
                      <span className="font-mono text-[8.5px] uppercase tracking-[0.12em] text-muted">
                        24 kHz
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="inline-flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.11em] text-muted">
                    <Phone className="h-3 w-3" aria-hidden="true" />
                    {voiceDemo.business}
                  </p>
                  <button
                    type="button"
                    onClick={replay}
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-field border border-line px-4 text-[12px] font-medium text-ink transition-colors duration-300 hover:border-line-strong hover:bg-elevated"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    Replay call
                  </button>
                </div>
              </div>

              <div className="p-6 md:p-8 lg:col-span-7">
                <div className="flex items-center justify-between">
                  <p className="eyebrow">Transcript</p>
                  <span className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                    Scripted demo
                  </span>
                </div>

                <div className="mt-4">
                  <CallTranscript
                    key={runId}
                    started={started}
                    reduce={reduce}
                    onStatus={handleStatus}
                  />
                </div>

                <p className="sr-only" aria-live="polite">
                  Call status: {statusLabel}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line px-4 py-4 md:px-6">
              <ul className="flex flex-wrap items-center gap-1.5">
                {['Twilio Voice', 'OpenAI Realtime', 'LiveKit', 'Postgres'].map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-line px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.08em] text-muted"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
              <p className="font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
                Front-end only · no audio
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}