import { useCallback, useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'
import { Mic, Phone, RotateCcw } from 'lucide-react'
import { voiceDemo, sections } from '../data/profile'
import { Button } from '../components/Button'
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

/** Types the scripted conversation in isolation from the rest of the section. */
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
      <div aria-hidden="true" className="border-t border-line">
        {lines.map((line, index) => {
          const visible = reduce || index <= lineIndex
          const current = !reduce && index === lineIndex && !finished
          const complete = reduce || index < lineIndex || finished
          const text = complete || reduce ? line.text : current ? line.text.slice(0, charCount) : line.text

          return (
            <div
              key={index}
              className={`grid grid-cols-[52px_1fr] gap-3 border-b border-line py-3 transition-opacity duration-300 ${
                visible ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="pt-0.5 font-mono text-[12px] text-muted">
                {line.speaker === 'agent' ? 'Agent' : 'Caller'}
              </span>
              <p className="text-[14px] leading-relaxed text-ink">
                {text}
                {current && charCount < line.text.length && (
                  <span className="ml-0.5 inline-block h-3.5 w-px bg-ink align-middle" />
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
          title={sections.voice.title}
          description={sections.voice.description}
          id="voice-title"
          action={
            <Button href="#contact" variant="ghost" size="sm">
              {sections.voice.cta}
            </Button>
          }
        />

        <div className="mt-10 overflow-hidden rounded-card border border-line bg-surface md:mt-12">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-3 md:px-6">
            <p className="text-[13px] text-muted">Inbound call · {voiceDemo.business}</p>
            <span className="inline-flex items-center gap-2 text-[13px] text-muted">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ink" />
              {statusLabel}
            </span>
          </div>

          <div className="grid lg:grid-cols-12">
            <div className="flex flex-col justify-between gap-8 border-b border-line p-6 md:p-8 lg:col-span-5 lg:border-b-0 lg:border-r">
              <div>
                <div className="flex items-center gap-4">
                  <div className="grid h-12 w-12 place-items-center rounded-full bg-elevated font-display text-lg text-ink">
                    {initials}
                  </div>
                  <div>
                    <p className="text-[15px] text-ink">{voiceDemo.caller}</p>
                    <p className="font-mono text-[12px] text-muted">{voiceDemo.phone}</p>
                  </div>
                </div>

                <div className="mt-8 rounded-field border border-line bg-bg p-4">
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 text-[12px] text-muted">
                      <Mic className="h-4 w-4" aria-hidden="true" />
                      {statusLabel}
                    </span>
                    <span className="font-mono text-[12px] tabular-nums text-muted">
                      {voiceDemo.duration}
                    </span>
                  </div>

                  <div className="mt-4">
                    <Waveform active={status === 'Speaking'} />
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="inline-flex items-center gap-2 text-[12px] text-muted">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {voiceDemo.business}
                </p>
                <button
                  type="button"
                  onClick={replay}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-field border border-line px-4 text-[13px] font-medium text-ink transition-colors duration-200 hover:border-line-strong hover:bg-elevated"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  Replay call
                </button>
              </div>
            </div>

            <div className="p-6 md:p-8 lg:col-span-7">
              <div className="flex items-center justify-between gap-4">
                <p className="text-[13px] text-ink">Transcript</p>
                <p className="text-[12px] text-muted">Scripted demo</p>
              </div>

              <div className="mt-3">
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

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-4 md:px-6">
            <p className="text-[12px] text-muted">
              {['Twilio Voice', 'OpenAI Realtime', 'LiveKit', 'Postgres'].join(' / ')}
            </p>
            <p className="text-[12px] text-muted">Front-end demo</p>
          </div>
        </div>
      </div>
    </section>
  )
}