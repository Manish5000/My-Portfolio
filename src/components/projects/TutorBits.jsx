import { useState } from 'react'
import { projects } from '../../data/portfolio'
import Phone from '../Phone'
import ProjectPanel from './ProjectPanel'

const SLOTS = ['09:00', '10:00', '11:30', '14:00', '16:00', '17:30']

function Avatar({ skin, hair, top, className }) {
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <path d="M12 124c0-34 22-46 48-46s48 12 48 46z" fill={top} />
      <path d="M50 66h20v18a10 10 0 0 1-20 0z" fill={skin} />
      <ellipse cx="60" cy="50" rx="22" ry="25" fill={skin} />
      <path d={hair} fill="#1b1730" />
    </svg>
  )
}

const student = { skin: '#c98a5e', top: '#ff5f6d', hair: 'M36 52c-4-30 12-34 24-34s28 6 24 34c-4-12-10-16-24-16s-20 4-24 16z' }
const tutor = { skin: '#a86f48', top: '#ffb52e', hair: 'M35 82c-6-50 6-66 25-66s31 16 25 66c-6-8-3-30-6-38-14 0-26-2-34-10-6 14-4 40-10 48z' }

function Call({ main, inset, label }) {
  return (
    <div className="call-screen absolute inset-0 bg-[#122a6b] text-white">
      <Avatar {...main} className="absolute inset-x-0 bottom-0 w-full" />
      <div className="absolute top-[3.4em] right-[1em] w-[5.4em] overflow-hidden rounded-[0.9em] bg-[#5fd3c4]">
        <Avatar {...inset} className="block w-full" />
      </div>
      <p className="absolute top-[3.4em] left-[1.1em] text-[1.1em] font-semibold">{label}</p>
    </div>
  )
}

function TutorPhones() {
  const [booked, setBooked] = useState('11:30')
  const [inClass, setInClass] = useState(false)

  return (
    <div className="flex">
      <Phone className="phone-pair phone-tilt-right" screen="bg-white text-midnight">
        <div className="px-[1.2em] pt-[3.6em]">
          <p className="text-[1.5em] font-semibold leading-tight">Book a class</p>
          <p>Student app</p>
          <div className="mt-[1.1em] grid gap-[0.5em]">
            {SLOTS.map((slot) => (
              <button
                key={slot}
                type="button"
                aria-pressed={slot === booked}
                onClick={() => setBooked(slot)}
                className={`h-[2.9em] rounded-[0.7em] font-semibold tabular-nums transition-[background-color,transform] active:scale-95 ${slot === booked ? 'bg-marigold' : 'bg-[#e6edf9] hover:bg-[#cfdcf3]'}`}
              >
                {slot}
              </button>
            ))}
          </div>
          <button type="button" onClick={() => setInClass(true)} className="mt-[1em] h-[3.2em] w-full rounded-[0.7em] bg-[#2456c4] font-semibold text-white transition-colors hover:bg-midnight">
            Join class
          </button>
        </div>
        {inClass && <Call main={tutor} inset={student} label="Your tutor" />}
      </Phone>

      <Phone className="phone-pair phone-behind phone-tilt-left" screen="bg-[#122a6b] text-white">
        <div className="px-[1.2em] pt-[3.6em]">
          <p className="text-[1.5em] font-semibold leading-tight">Today</p>
          <p>Tutor app</p>
          <ol className="mt-[1.1em]" aria-hidden="true">
            {SLOTS.map((slot) => (
              <li key={slot} className="flex h-[3.4em] items-center gap-[0.7em] border-t border-white/25 tabular-nums">
                {slot}
                <span className={`h-[2.3em] rounded-[0.5em] bg-marigold transition-[width] duration-500 ease-out ${slot === booked ? 'w-full' : 'w-0'}`} />
              </li>
            ))}
          </ol>
        </div>
        <p key={booked} aria-live="polite" className="toast absolute inset-x-[1em] bottom-[1.4em] rounded-[1em] bg-white p-[0.9em] font-semibold leading-snug text-midnight">
          New class booked for {booked}
        </p>
        {inClass && (
          <>
            <Call main={student} inset={tutor} label="Your student" />
            <button type="button" onClick={() => setInClass(false)} className="absolute inset-x-[25%] bottom-[1.4em] h-[3em] rounded-full bg-[#c92f42] font-semibold text-white">
              End class
            </button>
          </>
        )}
      </Phone>
    </div>
  )
}

export default function TutorBits() {
  return (
    <ProjectPanel
      project={projects.tutorBits}
      colors="bg-[#2456c4] text-white"
      phones={<TutorPhones />}
      art={
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="size-full" fill="none" stroke="#3266d8" strokeWidth="70">
          <circle cx="1080" cy="450" r="250" />
          <circle cx="1080" cy="450" r="430" />
          <circle cx="1080" cy="450" r="610" />
        </svg>
      }
    >
      <p className="mt-6 text-base">Book a slot in one app and it lands in the other. Then join the class.</p>
    </ProjectPanel>
  )
}
