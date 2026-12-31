import { useCallback, useEffect, useRef, useState } from 'react'
import { useInView } from '../../hooks/useInView'
import Phone from '../Phone'

const IMPACT = 38 // percent of the way through
const DURATION = 5600
const ALERTS = [
  { at: 52, title: 'Alarm sounding' },
  { at: 68, title: 'Group notified' },
  { at: 84, title: 'Emergency contacts notified' },
]

const ROAD = 'M60 620C80 520 230 500 210 400S70 300 100 200 230 90 200-20'

function Screen({ position }) {
  const crashed = position >= IMPACT
  return (
    <Phone className="phone-tilt-right" screen="bg-[#16204a] text-white">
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

/** A ride that ends in a crash, played once when it comes into view. */
export function RidersPhone() {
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

  return (
    <div ref={ref} className="text-center">
      <Screen position={position} />
      <button type="button" onClick={play} className="link mt-4 text-base">Replay the accident</button>
    </div>
  )
}
