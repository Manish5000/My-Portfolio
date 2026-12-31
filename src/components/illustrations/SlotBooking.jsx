import { useState } from 'react'

const SLOTS = ['09:00', '10:00', '11:30', '14:00', '16:00', '17:30']

/** Student app on the left, tutor app on the right: book in one, it lands in the other. */
export default function SlotBooking() {
  const [booked, setBooked] = useState('11:30')

  return (
    <div className="grid grid-cols-2 border border-line bg-raised">
      <div className="p-4 sm:p-7">
        <p className="font-semibold">Student app</p>
        <p className="text-base text-muted">Pick a slot</p>
        <div className="mt-5 grid gap-2 sm:mt-7 sm:grid-cols-2">
          {SLOTS.map((slot) => (
            <button
              key={slot}
              type="button"
              aria-pressed={slot === booked}
              onClick={() => setBooked(slot)}
              className={`min-h-11 rounded-[4px] border pt-0.5 tabular-nums transition-colors sm:min-h-14 ${
                slot === booked
                  ? 'border-marigold bg-marigold font-semibold text-midnight'
                  : 'border-line hover:border-ink'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <div className="border-l border-line p-4 sm:p-7">
        <p className="font-semibold">Tutor app</p>
        <p className="text-base text-muted" aria-live="polite">
          Class booked for {booked}
        </p>
        <ol className="mt-5 sm:mt-7" aria-hidden="true">
          {SLOTS.map((slot) => (
            <li key={slot} className="flex h-[3.25rem] items-center gap-3 border-t border-line sm:h-[1.95rem]">
              <span className="w-12 text-base tabular-nums text-muted">{slot}</span>
              <span
                className={`h-3 origin-left bg-marigold transition-[width] duration-500 ease-out motion-reduce:transition-none ${
                  slot === booked ? 'w-full' : 'w-0'
                }`}
              />
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
