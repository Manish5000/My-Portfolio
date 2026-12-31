import { useCallback, useEffect, useRef, useState } from 'react'
import { projects } from '../../data/portfolio'
import { useInView } from '../../hooks/useInView'
import Phone from '../Phone'
import ProjectPanel from './ProjectPanel'

const IMPACT = 38 // percent along the timeline
const DURATION = 5600
const ALERTS = [
  { at: 52, title: 'Alarm sounding' },
  { at: 68, title: 'Group notified' },
  { at: 84, title: 'Emergency contacts notified' },
]

// Road vibration, one hard impact, then stillness. Deterministic on purpose.
const TRACE = Array.from({ length: 601 }, (_, i) => {
  const sinceImpact = i / 6 - IMPACT
  let y = Math.sin(i * 0.9) * 7 + Math.sin(i * 0.37) * 9 + Math.sin(i * 2.3) * 5
  if (sinceImpact >= 0) {
    y = Math.sin(i * 1.7) * 1.5 - Math.cos(sinceImpact * 3.4) * 100 * Math.exp(-sinceImpact * 0.62)
  }
  return `${i ? 'L' : 'M'}${i * 2} ${(112 + y).toFixed(1)}`
}).join('')

const ROAD = 'M60 620C80 520 230 500 210 400S70 300 100 200 230 90 200-20'

function Trace({ className }) {
  return <path d={TRACE} fill="none" strokeWidth="2.5" vectorEffect="non-scaling-stroke" strokeLinejoin="round" className={className} />
}

function RidersPhone({ position }) {
  const crashed = position >= IMPACT
  return (
    <Phone className="phone-tilt-left" screen="bg-[#16204a] text-white">
      <svg viewBox="0 0 280 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
        <path d="M-20 90 300 40M-20 260l320-70M-20 470l320-40M40-20l60 640M250-20l-30 640" stroke="#263469" strokeWidth="10" />
        <path d={ROAD} fill="none" stroke="#3a4f9c" strokeWidth="26" />
        <path d={ROAD} fill="none" stroke="#ffb52e" strokeWidth="4" strokeDasharray="14 12" className="road-dash" />
        {[330, 392, 452].map((y, i) => (
          <circle key={y} cx={[118, 207, 200][i]} cy={y} r={i ? 10 : 13} fill={i ? '#5fd3c4' : '#ffb52e'} stroke="#fff" strokeWidth="4" className="rider-dot" style={{ '--i': i }} />
        ))}
      </svg>
      <div className="absolute inset-x-[1em] bottom-[1.2em] rounded-[1.2em] bg-white p-[1.1em] text-midnight">
        <p className="text-[1.15em] font-semibold leading-tight">Group ride</p>
        <p className="mt-[0.2em] leading-snug">Motion sensors listening</p>
      </div>

      <div className={`crash-screen ${crashed ? 'is-on' : ''}`}>
        <div className="relative mx-auto mt-[6em] grid size-[9em] place-items-center">
          <span className="alarm-ring" />
          <span className="alarm-ring [animation-delay:-0.7s]" />
          <span className="relative grid size-[6.2em] place-items-center rounded-full bg-white">
            <b className="text-[1.9em] font-bold leading-none text-[#e5323f] [transform:translateY(0.06em)]">SOS</b>
          </span>
        </div>
        <p className="mt-[1.6em] text-center text-[1.7em] font-bold leading-tight">Accident detected</p>
        <ul className="absolute inset-x-[1em] bottom-[1.4em] space-y-[0.6em]">
          {ALERTS.map(({ at, title }) => (
            <li key={title} className={`alert-row ${position >= at ? 'is-on' : ''}`}>{title}</li>
          ))}
        </ul>
      </div>
    </Phone>
  )
}

export default function Riders() {
  const [ref, inView] = useInView({ rootMargin: '0px 0px -25% 0px' })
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

  const status = ALERTS.findLast(({ at }) => position >= at)?.title ?? (position >= IMPACT ? 'Accident detected' : 'Riding')

  return (
    <ProjectPanel
      project={projects.riders}
      colors="bg-[#0d1433] text-white"
      phones={<RidersPhone position={position} />}
      art={
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="size-full">
          <path d="M900 900C930 620 1240 560 1190 360S980 160 1040-20" fill="none" stroke="#182150" strokeWidth="250" />
          <path d="M900 900C930 620 1240 560 1190 360S980 160 1040-20" fill="none" stroke="#ffb52e" strokeWidth="8" strokeDasharray="60 50" className="road-dash" />
        </svg>
      }
    >
      <div ref={ref} className="mt-7 max-w-[40rem] [@media(max-height:864px)]:lg:mt-4">
        <div className="relative h-28 [@media(max-height:864px)]:lg:h-16">
          <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
            <path d="M0 50H1200" className="stroke-white/50" strokeDasharray="4 6" vectorEffect="non-scaling-stroke" />
            <Trace className="stroke-white/25" />
          </svg>
          <svg viewBox="0 0 1200 220" preserveAspectRatio="none" className="absolute inset-0 size-full" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }} aria-hidden="true">
            <Trace className={position >= IMPACT ? 'stroke-[#ff5f6d]' : 'stroke-marigold'} />
          </svg>
          <input
            type="range" min="0" max="100" step="0.5"
            value={position}
            onPointerDown={stop}
            onChange={(event) => {
              stop()
              setPosition(Number(event.target.value))
            }}
            aria-label="Scrub through an accident"
            aria-valuetext={status}
            className="scrubber"
          />
        </div>
        <button type="button" onClick={play} className="link mt-4 [@media(max-height:864px)]:lg:mt-2">Replay the accident</button>
        <span className="ml-4 text-base opacity-85">or drag along the trace</span>
      </div>
    </ProjectPanel>
  )
}
