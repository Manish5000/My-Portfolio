import { useCallback, useEffect, useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'

const WIDTH = 1200
const HEIGHT = 240
const BASE = 150
const IMPACT = 38 // percent along the timeline
const DURATION = 5200

const EVENTS = [
  { at: 0, title: 'Riding', detail: 'Motion sensors listening' },
  { at: IMPACT, title: 'Accident detected', detail: 'Movement crosses the threshold' },
  { at: 54, title: 'Alarm sounds', detail: 'On the rider’s phone' },
  { at: 70, title: 'Group notified', detail: 'Everyone on the ride' },
  { at: 86, title: 'Contacts notified', detail: 'Saved emergency contacts' },
]

// Road vibration, one hard impact, then stillness. Deterministic on purpose.
const TRACE = Array.from({ length: 601 }, (_, i) => {
  const percent = i / 6
  const sinceImpact = percent - IMPACT
  let y = Math.sin(i * 0.9) * 7 + Math.sin(i * 0.37) * 9 + Math.sin(i * 2.3) * 5
  if (sinceImpact >= 0) {
    y = Math.sin(i * 1.7) * 1.5 - Math.cos(sinceImpact * 3.4) * 132 * Math.exp(-sinceImpact * 0.62)
  }
  return `${i ? 'L' : 'M'}${i * 2} ${(BASE + y).toFixed(1)}`
}).join('')

function Trace({ className }) {
  return (
    <path d={TRACE} fill="none" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinejoin="round" className={className} />
  )
}

export default function CrashTimeline() {
  const [ref, inView] = useInView('0px 0px -30% 0px')
  const [position, setPosition] = useState(100)
  const frame = useRef(0)

  const stop = useCallback(() => cancelAnimationFrame(frame.current), [])

  const play = useCallback(() => {
    stop()
    const start = performance.now()
    const tick = (now) => {
      const next = Math.min(100, Math.max(0, ((now - start) / DURATION) * 100))
      setPosition(next)
      if (next < 100) frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [stop])

  useEffect(() => {
    if (inView && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) play()
    return stop
  }, [inView, play, stop])

  const current = EVENTS.findLast(({ at }) => position >= at)

  return (
    <div ref={ref}>
      <div className="relative h-44 md:h-60">
        <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
          <path d={`M0 62H${WIDTH}`} className="stroke-white/45" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
          <Trace className="stroke-white/20" />
        </svg>
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          preserveAspectRatio="none"
          className="absolute inset-0 size-full"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
          aria-hidden="true"
        >
          <Trace className="stroke-marigold" />
        </svg>
        <span className="absolute left-0 top-[8%] text-base text-white/75">Threshold</span>
        <input
          type="range"
          min="0"
          max="100"
          step="0.5"
          value={position}
          onPointerDown={stop}
          onChange={(event) => {
            stop()
            setPosition(Number(event.target.value))
          }}
          aria-label="Scrub through an accident"
          aria-valuetext={`${current.title}. ${current.detail}.`}
          className="scrubber"
        />
      </div>

      <ol className="mt-6 lg:relative lg:h-20">
        {EVENTS.map(({ at, title, detail }) => (
          <li
            key={title}
            style={{ '--at': `${at}%` }}
            className={`flex justify-between gap-4 border-t border-white/20 py-2.5 transition-opacity duration-300 lg:absolute lg:left-[var(--at)] lg:block lg:w-[14%] lg:border-0 lg:p-0 ${
              position >= at ? 'opacity-100' : 'opacity-40'
            }`}
          >
            <span className="block font-semibold">{title}</span>
            <span className="block text-right text-base leading-snug text-white/75 lg:text-left">{detail}</span>
          </li>
        ))}
      </ol>

      <button type="button" onClick={play} className="link mt-6">
        Replay the accident
      </button>
      <span className="ml-4 text-base text-white/75">or drag along the trace</span>
    </div>
  )
}
