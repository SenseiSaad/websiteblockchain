import { Check, Play } from 'lucide-react'
import { demos } from '../data/demos'
import { hero } from '../data/site'

/** A small, honest product mock: the call UI, not a fake browser window. */
export function CallConsole() {
  const peaks = demos[0].peaks.slice(0, 44)
  const call = hero.preview

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-[22px] border border-panel-line bg-panel text-panel-text shadow-[0_30px_70px_-42px_rgba(22,21,19,0.65)]">
        <div className="flex items-center justify-between gap-4 border-b border-panel-line px-5 py-3.5">
          <span className="inline-flex items-center gap-2 text-[12px] text-panel-muted">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-signal-bright" />
            {call.label} · {call.company}
          </span>
          <span className="font-mono text-[12px] tabular-nums text-panel-muted">
            {call.duration}
          </span>
        </div>

        <div className="p-5 md:p-6">
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-panel-raised font-mono text-[12px] text-panel-muted">
              DW
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[14px] text-panel-text">{call.caller}</p>
              <p className="text-[12px] text-panel-muted">{call.callerType}</p>
            </div>
            <span className="rounded-full border border-panel-line px-2.5 py-1 font-mono text-[11px] text-signal-bright">
              Booking
            </span>
          </div>

          <div className="mt-6 flex h-14 items-center gap-[3px]" aria-hidden="true">
            {peaks.map((peak, index) => (
              <span
                key={index}
                className={`flex-1 rounded-full ${index < 28 ? 'bg-signal-bright' : 'bg-panel-line'}`}
                style={{ height: `${24 + peak * 54}%` }}
              />
            ))}
          </div>

          <div className="mt-5 space-y-4">
            <div className="max-w-[85%] rounded-[10px] bg-panel-raised px-3.5 py-2.5">
              <p className="font-mono text-[11px] text-panel-muted">Caller</p>
              <p className="mt-1 text-[13px] leading-relaxed text-panel-text">
                Can we do Thursday morning?
              </p>
            </div>
            <div className="max-w-[92%] rounded-[10px] border border-panel-line px-3.5 py-2.5">
              <p className="font-mono text-[11px] text-signal-bright">Agent</p>
              <p className="mt-1 text-[13px] leading-relaxed text-panel-text">
                {call.agentLine}
              </p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2.5 border-t border-panel-line pt-4">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-signal-bright text-panel">
              <Check className="h-4 w-4" aria-hidden="true" />
            </span>
            <p className="text-[13px] text-panel-text">{call.outcome}</p>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-panel-line pt-4">
            {call.meta.map((item) => (
              <p key={item} className="text-[12px] leading-snug text-panel-muted">
                {item}
              </p>
            ))}
          </div>
        </div>

        <a
          href="#work"
          className="group flex min-h-[48px] items-center justify-between gap-4 border-t border-panel-line px-5 py-3 text-[12px] text-panel-muted transition-colors hover:text-panel-text"
        >
          Hear a recorded call
          <span className="grid h-8 w-8 place-items-center rounded-full border border-panel-line transition-colors group-hover:border-signal-bright group-hover:text-signal-bright">
            <Play className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
        </a>
      </div>
      <p className="mt-3 text-center text-[11px] text-muted">
        Illustrative interface. Recorded samples below.
      </p>
    </div>
  )
}