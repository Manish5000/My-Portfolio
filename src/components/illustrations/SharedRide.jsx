import { useState } from 'react'

// Street-grid map. Booking a seat bends the driver's route past that pickup.
const START = [70, 330]
const END = [830, 90]
const PASSENGERS = [
  { seat: 'Front seat', stop: [230, 410], path: [[150, 330], [150, 410], [310, 410], [310, 250]] },
  { seat: 'Back left', stop: [470, 170], path: [[390, 250], [390, 170], [550, 170], [550, 250]] },
  { seat: 'Back right', stop: [710, 330], path: [[630, 250], [630, 330], [790, 330], [790, 90]] },
]
const DIRECT = [
  [[310, 330], [310, 250]],
  [],
  [[790, 250], [790, 90]],
]

const STREETS = [
  ...[90, 170, 250, 330, 410].map((y) => `M0 ${y}H900`),
  ...[70, 150, 310, 390, 550, 630, 790].map((x) => `M${x} 0V500`),
].join('')

function routeFor(booked) {
  const middle = PASSENGERS.flatMap(({ path }, i) => (booked.includes(i) ? path : DIRECT[i]))
  return `M${[START, ...middle, END].map((point) => point.join(' ')).join('L')}`
}

export default function SharedRide() {
  const [booked, setBooked] = useState([1])
  const route = routeFor(booked)
  const free = PASSENGERS.length - booked.length

  const toggle = (index) =>
    setBooked((seats) => (seats.includes(index) ? seats.filter((i) => i !== index) : [...seats, index]))

  return (
    <div className="grid border border-line bg-raised md:grid-cols-[1fr_16rem]">
      <svg viewBox="0 0 900 500" className="block size-full bg-[#d9e5f6]" aria-hidden="true">
        <path d={STREETS} stroke="#fff" strokeWidth="16" />
        <path d="M0 470C180 440 260 520 460 480S760 430 900 460V500H0z" fill="#8fb2e6" />
        {/* Keyed so the line redraws whenever the route changes. */}
        <path
          key={route}
          className="ride-route"
          d={route}
          pathLength="1"
          fill="none"
          stroke="#2a549f"
          strokeWidth="9"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        {PASSENGERS.map(({ seat, stop: [x, y] }, i) => (
          <circle
            key={seat}
            cx={x}
            cy={y}
            r={booked.includes(i) ? 17 : 10}
            fill={booked.includes(i) ? '#f5b52e' : '#fff'}
            stroke="#15203a"
            strokeWidth={booked.includes(i) ? 5 : 3}
          />
        ))}
        <circle cx={START[0]} cy={START[1]} r="15" fill="#15203a" stroke="#fff" strokeWidth="5" />
        <rect x={END[0] - 14} y={END[1] - 14} width="28" height="28" fill="#15203a" stroke="#fff" strokeWidth="5" />
      </svg>

      <div className="border-t border-line p-5 sm:p-7 md:flex md:flex-col md:border-t-0 md:border-l">
        <p className="font-semibold">Book a seat</p>
        <p className="text-base text-muted" aria-live="polite">
          {free === 0 ? 'The car is full' : `${free} of ${PASSENGERS.length} seats free`}
        </p>
        <div className="mt-5 grid grid-cols-2 gap-2">
          <p className="grid min-h-16 lg:min-h-28 place-items-center rounded-[4px] bg-midnight px-2 text-center text-base text-white">
            Driver
          </p>
          {PASSENGERS.map(({ seat }, i) => (
            <button
              key={seat}
              type="button"
              aria-pressed={booked.includes(i)}
              onClick={() => toggle(i)}
              className={`min-h-16 lg:min-h-28 rounded-[4px] border px-2 text-base leading-tight transition-colors ${
                booked.includes(i)
                  ? 'border-marigold bg-marigold font-semibold text-midnight'
                  : 'border-line hover:border-ink'
              }`}
            >
              {seat}
            </button>
          ))}
        </div>
        <p className="mt-5 text-base text-muted md:mt-auto md:pt-5">Each booking adds a pickup to the driver’s route.</p>
      </div>
    </div>
  )
}
