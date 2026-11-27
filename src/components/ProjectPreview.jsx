import { Lock, Phone } from 'lucide-react'

/* ---------------------------------------------------------------------------
   Simple, readable product previews. No windows, no chrome, no micro-text.
   They are decorative (the card carries the accessible name) and are replaced
   by a real screenshot when a project has an `image` field.
   --------------------------------------------------------------------------- */

const bars = [34, 62, 42, 78, 50, 88, 38, 70, 55, 82, 46, 72, 60, 92, 40, 66, 52, 86, 44, 74, 58, 80, 48, 68, 76, 42, 90, 56]

function Waveform() {
  return (
    <div className="flex h-8 items-center gap-[3px]" aria-hidden="true">
      {bars.map((height, index) => (
        <span
          key={index}
          className="w-[3px] rounded-full bg-line-strong"
          style={{ height: `${height}%` }}
        />
      ))}
    </div>
  )
}

function DashboardPreview() {
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[12px] text-muted">Portfolio value</p>
          <p className="mt-1 font-display text-[2rem] leading-none tabular-nums text-ink">
            $4.82m
          </p>
        </div>
        <p className="whitespace-nowrap font-mono text-[12px] tabular-nums text-muted">
          +2.4% this month
        </p>
      </div>

      <div className="min-h-[44px] flex-1">
        <svg
          viewBox="0 0 320 110"
          preserveAspectRatio="none"
          className="h-full w-full text-ink"
          aria-hidden="true"
        >
          <g opacity="0.12" stroke="currentColor" strokeWidth="0.7">
            <path d="M0 28h320M0 56h320M0 84h320" />
          </g>
          <path
            d="M0 88L30 82L60 86L90 68L120 73L150 57L180 62L210 44L240 49L270 30L300 35L320 22V110H0Z"
            fill="currentColor"
            opacity="0.06"
          />
          <path
            d="M0 88L30 82L60 86L90 68L120 73L150 57L180 62L210 44L240 49L270 30L300 35L320 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
            opacity="0.8"
          />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-3 border-t border-line pt-3">
        {[
          ['ETH', '41.2%'],
          ['USDC', '33.8%'],
          ['Other', '25.0%'],
        ].map(([label, value]) => (
          <div key={label}>
            <p className="text-[12px] text-muted">{label}</p>
            <p className="text-[13px] tabular-nums text-ink">{value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function GatePreview() {
  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface text-ink">
          <Lock className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[14px] text-ink">Holder access</p>
          <p className="text-[12px] text-muted">Checked every 15 minutes</p>
        </div>
      </div>

      <div className="space-y-2">
        {[
          ['AR', 'A. Rivera'],
          ['MK', 'M. Khan'],
        ].map(([initials, name]) => (
          <div
            key={name}
            className="flex items-center gap-2 rounded-field border border-line bg-surface px-3 py-2"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-elevated font-mono text-[12px] text-muted">
              {initials}
            </span>
            <span className="flex-1 text-[13px] text-ink">{name}</span>
            <span className="font-mono text-[12px] text-muted">Granted</span>
          </div>
        ))}
      </div>

      <p className="font-mono text-[12px] text-muted">1,900 members · 3 communities</p>
    </div>
  )
}

function AuditPreview() {
  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-baseline justify-between gap-4">
        <p className="text-[13px] text-ink">Contract review</p>
        <p className="font-mono text-[12px] text-muted">24 findings</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        {[
          ['3', 'Critical'],
          ['12', 'Open'],
          ['12', 'Fixed'],
        ].map(([value, label]) => (
          <div key={label}>
            <p className="font-display text-[2rem] leading-none tabular-nums text-ink">
              {value}
            </p>
            <p className="mt-1 text-[12px] text-muted">{label}</p>
          </div>
        ))}
      </div>

      <div className="space-y-2 border-t border-line pt-3">
        <div className="flex items-center justify-between gap-4 text-[12px]">
          <span className="text-ink">Reentrancy guard</span>
          <span className="font-mono text-muted">Fixed</span>
        </div>
        <div className="flex items-center justify-between gap-4 text-[12px]">
          <span className="text-ink">Access control</span>
          <span className="font-mono text-muted">Open</span>
        </div>
      </div>
    </div>
  )
}

function OpsPreview() {
  return (
    <div className="flex h-full flex-col justify-between gap-3">
      <div className="flex items-baseline justify-between">
        <p className="text-[13px] text-ink">Today</p>
        <p className="font-mono text-[12px] text-muted">60 routes</p>
      </div>

      <div className="flex-1 space-y-2">
        {[
          ['N-104', 'Dock 4 to Everett', 'On time'],
          ['N-118', 'Tacoma to Dock 2', 'Delayed'],
          ['N-121', 'Dock 1 to Bellevue', 'On time'],
        ].map(([route, path, status]) => (
          <div
            key={route}
            className="flex items-baseline gap-3 rounded-field border border-line bg-surface px-3 py-2"
          >
            <span className="font-mono text-[12px] text-ink">{route}</span>
            <span className="min-w-0 flex-1 truncate text-[12px] text-muted">{path}</span>
            <span className="text-[12px] text-ink">{status}</span>
          </div>
        ))}
      </div>

      <p className="hidden font-mono text-[12px] text-muted lg:block">
        2 exceptions · updated 8 min ago
      </p>
    </div>
  )
}

function StorePreview() {
  return (
    <div className="flex h-full items-stretch gap-5">
      <div className="flex w-[44%] items-center justify-center rounded-field border border-line bg-surface p-4">
        <div className="relative h-full max-h-[150px] w-full max-w-[105px] border border-line-strong bg-elevated">
          <div className="absolute inset-[18%] border border-line" />
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center">
        <p className="font-mono text-[12px] text-muted">Edition 12 of 40</p>
        <p className="mt-2 font-display text-[1.6rem] leading-tight text-ink">
          Fjord, No. 3
        </p>
        <p className="text-[12px] text-muted">Archival pigment print</p>
        <p className="mt-4 font-display text-[1.6rem] leading-none tabular-nums text-ink">
          €480
        </p>
        <p className="mt-1 text-[12px] text-muted">Framed · 50 × 70 cm</p>
      </div>
    </div>
  )
}

function ReceptionPreview() {
  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-center gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-surface text-ink">
          <Phone className="h-4 w-4" aria-hidden="true" />
        </span>
        <div>
          <p className="text-[14px] text-ink">Northwind Dental</p>
          <p className="font-mono text-[12px] tabular-nums text-muted">Live · 0:47</p>
        </div>
        <span className="ml-auto text-[12px] text-ink">Booked</span>
      </div>

      <Waveform />

      <div className="flex items-end justify-between gap-4 border-t border-line pt-3">
        <div>
          <p className="text-[12px] text-muted">Appointment</p>
          <p className="text-[13px] text-ink">Friday, 9:00 am</p>
        </div>
        <div className="text-right">
          <p className="text-[12px] text-muted">Confirmation</p>
          <p className="text-[13px] text-ink">Sent by text</p>
        </div>
      </div>
    </div>
  )
}

function DialerPreview() {
  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-baseline justify-between">
        <p className="text-[13px] text-ink">Outbound queue</p>
        <p className="font-mono text-[12px] text-muted">34 calls</p>
      </div>

      <div className="flex items-end gap-4">
        <p className="font-display text-[3rem] leading-none tabular-nums text-ink">22%</p>
        <p className="max-w-[150px] pb-1 text-[12px] leading-relaxed text-muted">
          of qualified leads booked a meeting
        </p>
      </div>

      <div className="space-y-2 border-t border-line pt-3">
        <div className="flex items-baseline justify-between gap-4 text-[12px]">
          <span className="text-ink">Harbor Labs</span>
          <span className="font-mono text-muted">Booked Tuesday</span>
        </div>
        <div className="flex items-baseline justify-between gap-4 text-[12px]">
          <span className="text-ink">Vela Studio</span>
          <span className="font-mono text-muted">Retry at 2:00</span>
        </div>
      </div>
    </div>
  )
}

function SystemPreview() {
  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="flex items-end justify-between gap-4">
        <p className="font-display text-[3rem] leading-none text-ink">Aa</p>
        <p className="pb-1 font-mono text-[12px] text-muted">38 components</p>
      </div>

      <div className="grid grid-cols-5 gap-2">
        {['bg-elevated', 'bg-line', 'bg-line-strong', 'bg-muted', 'bg-ink'].map((tone) => (
          <span key={tone} className={`h-9 rounded-[4px] border border-line ${tone}`} />
        ))}
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-line pt-3">
        <span className="rounded-[6px] bg-ink px-3 py-2 text-[12px] text-bg">
          Primary
        </span>
        <span className="rounded-[6px] border border-line px-3 py-2 text-[12px] text-ink">
          Secondary
        </span>
        <span className="text-[12px] text-muted">Neutral ramp</span>
      </div>
    </div>
  )
}

const previews = {
  dashboard: DashboardPreview,
  gate: GatePreview,
  audit: AuditPreview,
  ops: OpsPreview,
  store: StorePreview,
  reception: ReceptionPreview,
  dialer: DialerPreview,
  system: SystemPreview,
}

/** A plain product screen. Height is controlled by the card or modal. */
export function Preview({ variant }) {
  const Variant = previews[variant] || DashboardPreview

  return (
    <div aria-hidden="true" className="h-full w-full bg-elevated p-5 md:p-7">
      <Variant />
    </div>
  )
}