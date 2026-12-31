import { useState } from 'react'
import { projects } from '../../data/portfolio'
import Phone from '../Phone'
import ProjectPanel from './ProjectPanel'

// The app serves three kinds of people, and each side has its own colour.
const SIDES = [
  {
    name: 'Studios',
    color: '#4a35e0',
    line: 'Find a space for the shoot',
    action: 'Book',
    done: 'Booked',
    items: [
      { title: 'Photo studio', note: 'Lights and backdrops' },
      { title: 'Podcast room', note: 'Four microphones' },
    ],
  },
  {
    name: 'Creators',
    color: '#c81e4e',
    line: 'Find someone to work with',
    action: 'Invite',
    done: 'Invited',
    items: [
      { title: 'Food creator', note: 'Recipes and reviews' },
      { title: 'Travel creator', note: 'Short films' },
    ],
  },
  {
    name: 'Brands',
    color: '#0c7a45',
    line: 'Find a campaign to join',
    action: 'Apply',
    done: 'Applied',
    items: [
      { title: 'Summer launch', note: 'Three reels' },
      { title: 'Street style', note: 'Photos and a story' },
    ],
  },
]

const ART = [
  // Studio light, creator, campaign megaphone
  <path key="studio" d="M34 26h32l12 30H22zM50 56v34M34 96l16-12 16 12" />,
  <path key="creator" d="M50 22a16 16 0 1 0 0 32 16 16 0 1 0 0-32zM20 94c2-20 14-30 30-30s28 10 30 30" />,
  <path key="brand" d="M22 48v18h14l34 18V30L36 48zM40 68l6 24h10l-6-19M80 48v18" />,
]

function CoshotPhone() {
  const [side, setSide] = useState(1)
  const [sent, setSent] = useState([])
  const { name, color, line, action, done, items } = SIDES[side]
  const toggle = (title) =>
    setSent((titles) => (titles.includes(title) ? titles.filter((item) => item !== title) : [...titles, title]))

  return (
    <Phone className="phone-tilt-left" screen="bg-[#f4f3ff] text-midnight">
      <div className="absolute inset-x-0 top-0 h-[13.6em] rounded-b-[1.8em] transition-colors duration-500" style={{ backgroundColor: color }} />
      <div className="absolute inset-x-[1em] top-[4em] text-white" aria-live="polite">
        <p className="text-[1.6em] font-semibold leading-tight">{name}</p>
        <p className="leading-snug">{line}</p>
      </div>
      <div className="absolute inset-x-[0.8em] top-[9.3em] grid grid-cols-3 rounded-full bg-white p-[0.3em]">
        {SIDES.map((option, i) => (
          <button
            key={option.name}
            type="button"
            aria-pressed={i === side}
            onClick={() => setSide(i)}
            className="h-[2.6em] rounded-full font-semibold transition-colors duration-300"
            style={i === side ? { backgroundColor: color, color: '#fff' } : undefined}
          >
            {option.name}
          </button>
        ))}
      </div>
      <ul key={name} className="absolute inset-x-[1em] top-[15em] space-y-[0.8em]">
        {items.map(({ title, note }) => {
          const active = sent.includes(title)
          return (
            <li key={title} className="toast rounded-[1.2em] bg-white p-[0.7em]">
              <div className="grid h-[4em] place-items-center rounded-[0.8em]" style={{ backgroundColor: `${color}1f` }}>
                <svg viewBox="0 0 100 112" className="h-[3.1em]" fill="none" stroke={color} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {ART[side]}
                </svg>
              </div>
              <div className="mt-[0.6em] flex items-center justify-between gap-[0.4em]">
                <div className="min-w-0">
                  <p className="font-semibold leading-tight">{title}</p>
                  <p className="text-[0.85em] leading-tight">{note}</p>
                </div>
                <button
                  type="button"
                  aria-pressed={active}
                  aria-label={`${active ? done : action}: ${title}`}
                  onClick={() => toggle(title)}
                  className="h-[2.5em] shrink-0 rounded-full border-[0.12em] px-[0.8em] font-semibold transition-[background-color,color,transform] active:scale-95"
                  style={{ borderColor: color, backgroundColor: active ? '#fff' : color, color: active ? color : '#fff' }}
                >
                  {active ? done : action}
                </button>
              </div>
            </li>
          )
        })}
      </ul>
    </Phone>
  )
}

export default function Coshot() {
  return (
    <ProjectPanel
      project={projects.coshot}
      colors="bg-[#4a35e0] text-white"
      phones={<CoshotPhone />}
      art={
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="size-full" fill="none" stroke="#5a46ea" strokeWidth="46">
          <circle cx="1120" cy="470" r="250" />
          <circle cx="1120" cy="470" r="430" />
          <circle cx="1120" cy="470" r="610" />
          <circle cx="1120" cy="470" r="790" />
        </svg>
      }
    >
      <p className="mt-6 text-base">Switch between the three sides, then book, invite or apply.</p>
    </ProjectPanel>
  )
}
