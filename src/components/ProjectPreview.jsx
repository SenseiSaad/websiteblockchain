import { Check, Lock, Phone } from 'lucide-react'

/* ---------------------------------------------------------------------------
   Generated monochrome previews. These are decorative (the card carries the
   accessible name) and are replaced by a real screenshot when a project has
   an `image` field.
   --------------------------------------------------------------------------- */

const waveHeights = [38, 62, 30, 78, 48, 88, 36, 70, 52, 82, 44, 74, 58, 94, 40, 66, 50, 84, 34, 72, 56, 80, 46, 64, 76, 42, 90, 54, 68, 48]

function DashboardPreview() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">Total assets</p>
          <p className="mt-1 font-display text-[clamp(1.15rem,2.2vw,1.7rem)] leading-none text-ink">
            $4,820,441
          </p>
        </div>
        <span className="whitespace-nowrap rounded-full border border-line px-2 py-1 font-mono text-[8.5px] uppercase tracking-[0.1em] text-muted">
          3 chains
        </span>
      </div>

      <div className="min-h-[52px] flex-1 overflow-hidden rounded-field border border-line bg-elevated">
        <svg viewBox="0 0 320 120" preserveAspectRatio="none" className="h-full w-full text-ink" aria-hidden="true">
          <g opacity="0.14" stroke="currentColor" strokeWidth="0.6">
            <path d="M0 30h320M0 60h320M0 90h320" />
          </g>
          <path
            d="M0 92L30 84L60 88L90 70L120 74L150 58L180 62L210 44L240 50L270 30L300 36L320 22V120H0Z"
            fill="currentColor"
            opacity="0.07"
          />
          <path
            d="M0 92L30 84L60 88L90 70L120 74L150 58L180 62L210 44L240 50L270 30L300 36L320 22"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinejoin="round"
            opacity="0.8"
          />
        </svg>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          ['ETH', '41.2%'],
          ['USDC', '33.8%'],
          ['Other', '25.0%'],
        ].map(([label, value]) => (
          <div key={label} className="rounded-[8px] border border-line bg-surface px-2 py-1.5">
            <p className="font-mono text-[8px] uppercase tracking-[0.1em] text-muted">{label}</p>
            <p className="mt-0.5 text-[11px] font-medium text-ink">{value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function GatePreview() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">Kestrel / members</p>
        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[8.5px] text-muted">1,900</span>
      </div>

      <div className="flex items-center gap-3 rounded-field border border-line bg-elevated p-3">
        <div className="grid h-9 w-9 shrink-0 place-items-center rounded-field border border-line bg-surface">
          <Lock className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="text-[11px] font-medium text-ink">Token-gated access</p>
          <p className="mt-0.5 font-mono text-[8.5px] uppercase tracking-[0.08em] text-muted">
            verified every 15 min
          </p>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-1.5">
        {[
          ['AR', 'A. Rivera', 'Granted'],
          ['MK', 'M. Khan', 'Granted'],
          ['JT', 'J. Toft', 'Granted'],
        ].map(([initials, name, status]) => (
          <div key={name} className="flex items-center gap-2.5 rounded-[8px] border border-line bg-surface px-2.5 py-2">
            <span className="grid h-5 w-5 place-items-center rounded-full border border-line font-mono text-[7px] text-muted">
              {initials}
            </span>
            <span className="min-w-0 flex-1 truncate text-[10px] text-ink">{name}</span>
            <span className="inline-flex items-center gap-1 font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
              <Check className="h-2.5 w-2.5" aria-hidden="true" />
              {status}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function AuditPreview() {
  const findings = [
    { severity: 'High', width: 'w-20', fixed: true },
    { severity: 'Med', width: 'w-14', fixed: true },
    { severity: 'Low', width: 'w-24', fixed: false },
  ]

  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">Review / 24 findings</p>
        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[8.5px] text-muted">12 fixed</span>
      </div>

      <div className="flex-1 space-y-1.5 overflow-hidden">
        {findings.map((finding, index) => (
          <div key={finding.severity} className="flex items-center gap-2.5 rounded-[8px] border border-line bg-surface px-2.5 py-2">
            <span className="font-mono text-[8px] text-muted">{`0${index + 1}`}</span>
            <span className="w-9 shrink-0 rounded-[4px] border border-line px-1 py-0.5 text-center font-mono text-[7px] uppercase tracking-[0.06em] text-ink">
              {finding.severity}
            </span>
            <span className={`h-1 ${finding.width} rounded-full bg-line-strong`} />
            <span className="ml-auto font-mono text-[8px] uppercase tracking-[0.06em] text-muted">
              {finding.fixed ? 'Fixed' : 'Open'}
            </span>
          </div>
        ))}

        <div className="rounded-[8px] border border-line bg-elevated p-2.5">
          <div className="space-y-1">
            <span className="block h-1 w-4/5 rounded-full bg-line-strong" />
            <span className="block h-1 w-3/5 rounded-full bg-line" />
            <span className="block h-1 w-2/3 rounded-full bg-line" />
          </div>
        </div>
      </div>
    </div>
  )
}

function OpsPreview() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center gap-3 border-b border-line pb-2 font-mono text-[8.5px] uppercase tracking-[0.08em]">
        <span className="border-b border-ink pb-1 text-ink">Routes</span>
        <span className="text-muted">Drivers</span>
        <span className="text-muted">Exceptions</span>
        <span className="ml-auto rounded-full border border-line px-2 py-0.5 text-ink">Live</span>
      </div>

      <div className="flex-1 space-y-1.5">
        {[
          ['N-104', 'Dock 4 → Everett', '09:20', 'On time'],
          ['N-118', 'Tacoma → Dock 2', '10:05', 'Delayed'],
          ['N-121', 'Dock 1 → Bellevue', '11:40', 'On time'],
        ].map(([route, path, time, status]) => (
          <div key={route} className="flex items-center gap-2.5 rounded-[8px] border border-line bg-surface px-2.5 py-2">
            <span className="font-mono text-[9px] text-ink">{route}</span>
            <span className="min-w-0 flex-1 truncate text-[9px] text-muted">{path}</span>
            <span className="font-mono text-[8px] text-muted">{time}</span>
            <span className="h-1.5 w-1.5 rounded-full bg-ink" />
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-line pt-2">
        {[
          ['60', 'Routes'],
          ['0', 'Errors'],
          ['2h', 'Saved'],
        ].map(([value, label]) => (
          <div key={label}>
            <p className="text-[12px] font-medium text-ink">{value}</p>
            <p className="font-mono text-[8px] uppercase tracking-[0.08em] text-muted">{label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

function StorePreview() {
  return (
    <div className="flex h-full gap-3">
      <div className="flex w-1/2 flex-col rounded-field border border-line bg-elevated p-3">
        <div className="relative flex-1 border border-line bg-surface">
          <div className="absolute inset-[18%] border border-line-strong" />
          <div className="absolute inset-[28%] border border-line bg-elevated" />
        </div>
        <p className="mt-2 font-mono text-[8px] uppercase tracking-[0.1em] text-muted">Edition 12 / 40</p>
      </div>

      <div className="flex w-1/2 flex-col justify-between gap-2 py-0.5">
        <div>
          <p className="font-display text-[15px] leading-none text-ink">Fjord, No. 3</p>
          <p className="mt-1 text-[9px] text-muted">Archival pigment print</p>
        </div>
        <div className="flex gap-1.5">
          {['S', 'M', 'L'].map((size, index) => (
            <span
              key={size}
              className={`grid h-6 w-6 place-items-center rounded-[5px] border font-mono text-[8px] ${
                index === 1 ? 'border-ink text-ink' : 'border-line text-muted'
              }`}
            >
              {size}
            </span>
          ))}
        </div>
        <div className="flex items-center justify-between border-t border-line pt-2">
          <span className="text-[11px] font-medium text-ink">€480</span>
          <span className="rounded-[5px] bg-ink px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.08em] text-bg">
            Add
          </span>
        </div>
      </div>
    </div>
  )
}

function ReceptionPreview() {
  return (
    <div className="grid h-full grid-cols-2 gap-2.5">
      <div className="flex flex-col items-center justify-center gap-2 rounded-field border border-line bg-elevated p-3 text-center">
        <div className="relative grid h-10 w-10 place-items-center rounded-full border border-line bg-surface">
          <Phone className="h-3.5 w-3.5 text-ink" aria-hidden="true" />
        </div>
        <div>
          <p className="text-[10px] font-medium text-ink">Northwind Dental</p>
          <p className="mt-0.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted">live · 0:47</p>
        </div>
        <div className="flex h-6 items-center gap-[2px]">
          {waveHeights.slice(0, 16).map((height, index) => (
            <span
              key={index}
              className="w-[2px] rounded-full bg-ink"
              style={{ height: `${Math.max(15, height * 0.6)}%` }}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-col justify-center gap-1.5">
        <div className="max-w-[95%] rounded-[8px] border border-line bg-surface px-2.5 py-2">
          <p className="text-[9px] leading-snug text-ink">I can move you to Friday at nine.</p>
        </div>
        <div className="ml-auto max-w-[85%] rounded-[8px] bg-elevated px-2.5 py-2">
          <p className="text-[9px] leading-snug text-ink">Perfect, thank you.</p>
        </div>
        <div className="max-w-[90%] rounded-[8px] border border-line bg-surface px-2.5 py-2">
          <p className="text-[9px] leading-snug text-muted">Booked · confirmation sent</p>
        </div>
      </div>
    </div>
  )
}

function DialerPreview() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">Outbound / queue 34</p>
        <span className="inline-flex items-center gap-1.5 font-mono text-[8px] uppercase tracking-[0.08em] text-muted">
          <span className="h-1 w-1 rounded-full bg-ink" />
          calling
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-1.5">
        {[
          ['Harbor Labs', 'Qualified · booked'],
          ['Vela Studio', 'No answer · retry 2'],
          ['Finch & Co', 'Booked · Tue 10:00'],
        ].map(([name, status], index) => (
          <div key={name} className="flex items-center gap-2.5 rounded-[8px] border border-line bg-surface px-2.5 py-2">
            <span className="grid h-5 w-5 place-items-center rounded-full border border-line font-mono text-[7px] text-muted">
              {`0${index + 1}`}
            </span>
            <span className="text-[10px] text-ink">{name}</span>
            <span className="ml-auto font-mono text-[7.5px] uppercase tracking-[0.06em] text-muted">
              {status}
            </span>
          </div>
        ))}
      </div>

      <div className="flex h-7 items-center justify-center gap-[2px] border-t border-line pt-2">
        {waveHeights.map((height, index) => (
          <span
            key={index}
            className="w-[2px] rounded-full bg-line-strong"
            style={{ height: `${Math.max(12, height * 0.5)}%` }}
          />
        ))}
      </div>
    </div>
  )
}

function SystemPreview() {
  return (
    <div className="flex h-full flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="font-mono text-[9px] uppercase tracking-[0.12em] text-muted">Foundations / 38 components</p>
        <span className="rounded-full border border-line px-2 py-0.5 font-mono text-[8.5px] text-muted">v2.4</span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-12 gap-3">
        <div className="col-span-5 flex flex-col justify-between rounded-field border border-line bg-surface p-3">
          <div>
            <p className="font-mono text-[8px] uppercase tracking-[0.08em] text-muted">Neutrals</p>
            <div className="mt-2 grid grid-cols-5 gap-1">
              {['bg-elevated', 'bg-line', 'bg-line-strong', 'bg-muted', 'bg-ink'].map((tone) => (
                <span key={tone} className={`aspect-square rounded-[3px] border border-line ${tone}`} />
              ))}
            </div>
          </div>
          <div>
            <p className="font-display text-2xl leading-none text-ink">Aa</p>
            <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.08em] text-muted">Serif / 32</p>
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-between rounded-field border border-line bg-surface p-3">
          <p className="font-mono text-[8px] uppercase tracking-[0.08em] text-muted">Components</p>
          <div className="flex items-center gap-2">
            <span className="rounded-[5px] bg-ink px-2.5 py-1 font-mono text-[8px] text-bg">Primary</span>
            <span className="rounded-[5px] border border-line px-2.5 py-1 font-mono text-[8px] text-ink">Ghost</span>
          </div>
          <div className="rounded-[5px] border border-line px-2 py-1.5 font-mono text-[8px] text-muted">
            Input field
          </div>
          <div className="flex items-center gap-2">
            <span className="relative h-3 w-6 rounded-full border border-line bg-elevated">
              <span className="absolute right-0.5 top-0.5 h-1.5 w-1.5 rounded-full bg-ink" />
            </span>
            <span className="font-mono text-[8px] text-muted">Toggle</span>
          </div>
        </div>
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

/**
 * Renders a small window frame with a variant-specific mock inside.
 * Height is controlled by the parent.
 */
export function Preview({ variant }) {
  const Variant = previews[variant] || DashboardPreview

  return (
    <div aria-hidden="true" className="flex h-full w-full flex-col bg-elevated p-3 md:p-4">
      <div className="flex min-h-0 flex-1 flex-col overflow-hidden rounded-field border border-line bg-surface">
        <div className="flex shrink-0 items-center gap-1.5 border-b border-line px-3 py-2">
          <span className="h-1.5 w-1.5 rounded-full border border-line-strong" />
          <span className="h-1.5 w-1.5 rounded-full border border-line-strong" />
          <span className="h-1.5 w-1.5 rounded-full border border-line-strong" />
          <span className="ml-2 h-4 flex-1 rounded-[3px] border border-line bg-elevated" />
        </div>
        <div className="min-h-0 flex-1 overflow-hidden p-3 md:p-4">
          <Variant />
        </div>
      </div>
    </div>
  )
}