import { useRef, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00'
  const minutes = Math.floor(seconds / 60)
  const rest = Math.floor(seconds % 60)
  return `${minutes}:${String(rest).padStart(2, '0')}`
}

/**
 * Custom audio player for the recorded demos. Uses a real <audio> element and
 * a native range input for keyboard and screen-reader seeking.
 */
export function AudioPlayer({ demo }) {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [current, setCurrent] = useState(0)
  const [duration, setDuration] = useState(demo.duration)
  const [muted, setMuted] = useState(false)
  const [error, setError] = useState('')

  const max = duration || demo.duration
  const progress = max ? Math.min(1, current / max) : 0

  const toggle = async () => {
    const audio = audioRef.current
    if (!audio) return

    if (audio.paused) {
      try {
        if (audio.ended || audio.currentTime >= max - 0.1) {
          audio.currentTime = 0
          setCurrent(0)
        }
        await audio.play()
        setError('')
      } catch {
        setError('This sample could not start. Try again, or open the audio file directly.')
      }
    } else {
      audio.pause()
    }
  }

  const seek = (event) => {
    const audio = audioRef.current
    const next = Number(event.target.value)
    setCurrent(next)
    if (audio && Number.isFinite(next)) audio.currentTime = next
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return
    audio.muted = !audio.muted
    setMuted(audio.muted)
  }

  return (
    <div className="on-panel">
      <audio
        ref={audioRef}
        src={demo.audio}
        preload="metadata"
        playsInline
        className="hidden"
        onLoadedMetadata={(event) => {
          const next = event.currentTarget.duration
          if (Number.isFinite(next) && next > 0) setDuration(next)
        }}
        onTimeUpdate={(event) => setCurrent(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false)
          setCurrent(max)
        }}
        onCanPlay={() => setError('')}
        onError={() => setError('This sample could not load. Try another demo or open the audio file directly.')}
      />

      <div className="flex items-center justify-between gap-4">
        <span className="inline-flex items-center gap-2 rounded-full border border-panel-line px-2.5 py-1 font-mono text-[11px] text-signal-bright">
          {demo.direction}
        </span>
        <span className="text-[12px] text-panel-muted">
          {demo.industry} · recorded sample
        </span>
      </div>

      <h3 className="mt-5 font-display text-[2.15rem] leading-none tracking-[-0.02em] text-panel-text">
        {demo.title}
      </h3>
      <p className="mt-3 measure text-[15px] leading-relaxed text-panel-muted">
        {demo.description}
      </p>

      <div className="mt-6 rounded-card border border-panel-line bg-panel-raised p-4 md:p-5">
        <div className="flex items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={toggle}
              aria-label={`${playing ? 'Pause' : 'Play'} sample: ${demo.title}`}
              className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-signal-bright text-panel transition-colors duration-200 hover:bg-white sm:h-14 sm:w-14"
            >
              {playing ? (
                <Pause className="h-5 w-5" aria-hidden="true" fill="currentColor" />
              ) : (
                <Play className="ml-0.5 h-5 w-5" aria-hidden="true" fill="currentColor" />
              )}
            </button>
            <div className="min-w-0">
              <p className="truncate text-[13px] text-panel-text">
                {playing ? 'Playing sample' : 'Play sample'}
              </p>
              <p className="mt-0.5 font-mono text-[12px] tabular-nums text-panel-muted">
                {formatTime(current)} / {formatTime(max)}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={toggleMute}
            aria-label={muted ? 'Unmute sample' : 'Mute sample'}
            aria-pressed={muted}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-panel-line text-panel-muted transition-colors duration-200 hover:border-panel-text hover:text-panel-text"
          >
            {muted ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>

        <div className="group relative mt-4 rounded-[4px] focus-within:outline focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-panel-text">
          <div className="flex h-16 items-center gap-[2px]" aria-hidden="true">
            {demo.peaks.map((peak, index) => {
              const played = index / demo.peaks.length <= progress
              return (
                <span
                  key={index}
                  className={`min-w-[2px] flex-1 rounded-full transition-colors duration-150 ${
                    index % 2 === 1 ? 'hidden sm:block' : ''
                  } ${played ? 'bg-signal-bright' : 'bg-panel-line'}`}
                  style={{ height: `${18 + peak * 82}%` }}
                />
              )
            })}
          </div>

          <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-panel-line">
            <div
              className="h-full rounded-full bg-signal-bright"
              style={{ width: `${progress * 100}%` }}
            />
          </div>

          <input
            type="range"
            min="0"
            max={max}
            step="0.1"
            value={Math.min(current, max)}
            onChange={seek}
            aria-label={`Seek within ${demo.title}`}
            aria-valuetext={`${formatTime(current)} of ${formatTime(max)}`}
            className="seek-input absolute inset-0 h-full w-full opacity-0"
          />
        </div>

        {error && (
          <p role="alert" className="mt-4 border-t border-panel-line pt-3 text-[13px] leading-relaxed text-panel-text">
            {error}{' '}
            <a
              href={demo.audio}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[44px] items-center underline underline-offset-2"
            >
              Open audio
            </a>
          </p>
        )}
      </div>
    </div>
  )
}