import { useState } from 'react'
import { projects } from '../../data/portfolio'
import Phone from '../Phone'
import ProjectPanel from './ProjectPanel'

// Booking a seat bends the driver's route past that passenger's pickup.
const PICKUPS = [
  { seat: 'Front', stop: [90, 330], detour: 'L50 280L50 330L130 330L130 230', direct: 'L130 280L130 230' },
  { seat: 'Back left', stop: [170, 180], detour: 'L130 180L210 180', direct: 'L210 230' },
  { seat: 'Back right', stop: [240, 130], detour: 'L210 180L240 180L240 80', direct: 'L210 80' },
]

function routeFor(booked) {
  return `M20 280${PICKUPS.map(({ detour, direct }, i) => (booked.includes(i) ? detour : direct)).join('')}L262 80`
}

function CaravaPhone() {
  const [booked, setBooked] = useState([1])
  const route = routeFor(booked)
  const free = PICKUPS.length - booked.length
  const toggle = (index) =>
    setBooked((seats) => (seats.includes(index) ? seats.filter((i) => i !== index) : [...seats, index]))

  return (
    <Phone className="phone-tilt-left" screen="bg-[#dbe7fa] text-midnight">
      <svg viewBox="0 0 280 400" className="absolute inset-x-0 top-0 w-full" aria-hidden="true">
        <path d="M0 80H280M0 130H280M0 180H280M0 230H280M0 280H280M0 330H280M50 0V400M130 0V400M210 0V400M240 0V400" stroke="#fff" strokeWidth="9" />
        <path d="M0 380C70 350 150 400 280 350V400H0z" fill="#8fc1f5" />
        <path key={route} d={route} pathLength="1" className="route-line" fill="none" stroke="#2456c4" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
        {PICKUPS.map(({ seat, stop: [x, y] }, i) => (
          <circle key={seat} cx={x} cy={y} r={booked.includes(i) ? 9 : 5} fill={booked.includes(i) ? '#ff5f6d' : '#fff'} stroke="#15203a" strokeWidth="3" className="transition-all duration-300" />
        ))}
        <rect x="254" y="72" width="16" height="16" fill="#15203a" stroke="#fff" strokeWidth="3" />
        <g className="route-car" style={{ offsetPath: `path('${route}')` }}>
          <rect x="-13" y="-8" width="26" height="16" rx="5" fill="#15203a" stroke="#fff" strokeWidth="2.5" />
          <rect x="1" y="-5" width="6" height="10" rx="1.5" fill="#ffb52e" />
        </g>
      </svg>
      <div className="absolute inset-x-0 bottom-0 rounded-t-[1.5em] bg-white px-[1.2em] pt-[1.3em] pb-[1.8em]">
        <p className="text-[1.25em] font-semibold leading-tight">Pick your seat</p>
        <p className="leading-snug" aria-live="polite">{free === 0 ? 'The car is full' : `${free} of ${PICKUPS.length} seats free`}</p>
        <div className="mt-[0.9em] grid grid-cols-2 gap-[0.5em]">
          <p className="grid h-[3.4em] place-items-center rounded-[0.7em] bg-midnight text-white">Driver</p>
          {PICKUPS.map(({ seat }, i) => (
            <button
              key={seat}
              type="button"
              aria-pressed={booked.includes(i)}
              onClick={() => toggle(i)}
              className={`h-[3.4em] rounded-[0.7em] font-semibold transition-[background-color,color,transform] active:scale-95 ${booked.includes(i) ? 'bg-[#c92f42] text-white' : 'bg-[#e6edf9] hover:bg-[#cfdcf3]'}`}
            >
              {seat}
            </button>
          ))}
        </div>
      </div>
    </Phone>
  )
}

export default function Carava() {
  return (
    <ProjectPanel
      project={projects.carava}
      colors="bg-marigold text-midnight"
      phones={<CaravaPhone />}
      art={
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="size-full">
          <path d="M-50 140 1500 20M-50 420 1500 300M-50 720 1500 600M180-50l110 1000M620-50l110 1000M1080-50l110 1000" stroke="#ffc451" strokeWidth="46" />
        </svg>
      }
    >
      <p className="mt-6 text-base">Try booking a seat. The driver’s route changes to pick you up.</p>
    </ProjectPanel>
  )
}
