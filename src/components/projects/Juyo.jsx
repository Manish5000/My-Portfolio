import { projects } from '../../data/portfolio'
import Phone from '../Phone'
import ProjectPanel from './ProjectPanel'

// A made-up day: asleep, a morning run, a desk job, an evening walk.
const HOURS = [2, 2, 2, 8, 62, 96, 40, 18, 14, 30, 22, 12, 26, 58, 74, 36, 14, 4]
const BEAT = 'h60l14-26 14 26h26l12 18 22-108 24 138 16-48h34l16-22 18 22h64'
const RINGS = [
  { r: 88, value: 0.82, color: '#d63447' },
  { r: 66, value: 0.64, color: '#ffb52e' },
  { r: 44, value: 0.9, color: '#0f8a8c' },
]

export default function Juyo() {
  return (
    <ProjectPanel
      project={projects.juyo}
      colors="bg-[#ff7d6b] text-midnight"
      phones={
        <Phone className="phone-tilt-left" screen="bg-white text-midnight">
          <div aria-hidden="true" className="flex h-full flex-col px-[1.3em] pt-[3.6em] pb-[1.6em]">
            <p className="text-[1.6em] font-semibold leading-tight">Today</p>
            <svg viewBox="0 0 220 220" className="mx-auto mt-[1em] w-[78%] -rotate-90">
              {RINGS.map(({ r, value, color }, i) => (
                <g key={r} fill="none" strokeWidth="17" strokeLinecap="round">
                  <circle cx="110" cy="110" r={r} stroke={color} opacity=".18" />
                  <circle cx="110" cy="110" r={r} stroke={color} pathLength="1" className="ring" style={{ '--value': value, '--i': i }} />
                </g>
              ))}
            </svg>
            <div className="mt-[1.4em] rounded-[1.1em] bg-[#ffe3dd] p-[1em]">
              <p className="font-semibold">Heart</p>
              <svg viewBox="0 0 320 150" className="mt-[0.2em] w-full" fill="none" stroke="#d63447" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round">
                <path d={`M0 90${BEAT}`} pathLength="1" className="heartbeat" />
              </svg>
            </div>
            <div className="mt-[1em] flex min-h-0 flex-1 items-end gap-[0.25em]">
              {HOURS.map((value, i) => (
                <span key={i} className={`day-bar flex-1 rounded-t-[0.2em] ${value > 55 ? 'bg-[#d63447]' : 'bg-midnight'}`} style={{ height: `${value}%`, '--i': i }} />
              ))}
            </div>
          </div>
        </Phone>
      }
      art={
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="size-full" fill="none" stroke="#ff9686" strokeWidth="34" strokeLinejoin="round">
          <path d="M-20 800H560l50-70 50 70h70l50 60 120-700 110 720 60-80h500" pathLength="1" className="heartbeat" />
        </svg>
      }
    />
  )
}
