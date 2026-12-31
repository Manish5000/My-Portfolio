import { useRef } from 'react'
import portrait from '../assets/profile.webp'
import { toolkit } from '../data/portfolio'
import { useScrollFrame } from '../hooks/useScrollFrame'
import Reveal from './Reveal'

const STATEMENT =
  'Most of my work happens where Flutter hands over to the phone: a sensor that has to notice a crash, a location that keeps updating in the background, health data only the operating system can give you.'
const WORDS = STATEMENT.split(' ')

// The photo sits in the outline of a phone, like the one in the scene above.
const FRAME = 'M200 6H314a60 60 0 0 1 60 60V494a60 60 0 0 1-60 60H86a60 60 0 0 1-60-60V66a60 60 0 0 1 60-60z'

function Statement() {
  const ref = useRef(null)

  useScrollFrame(() => {
    const { top, height } = ref.current.getBoundingClientRect()
    const viewport = window.innerHeight
    const progress = Math.min(1, Math.max(0, (viewport * 0.85 - top) / (height + viewport * 0.35)))
    ref.current.style.setProperty('--read', (progress * (WORDS.length + 4)).toFixed(2))
  })

  return (
    <p ref={ref} className="statement text-[clamp(1.75rem,3.7vw,3.4rem)] leading-[1.12] font-semibold tracking-tight">
      {WORDS.map((word, i) => (
        <span key={i} style={{ '--i': i }}>{word} </span>
      ))}
    </p>
  )
}

export default function About() {
  return (
    <section id="about" className="relative z-10 bg-raised py-28 md:py-44">
      <div className="shell">
        <div className="grid items-center gap-x-6 gap-y-14 lg:gap-x-16 md:grid-cols-12">
          <Reveal className="window md:col-span-5">
            <svg viewBox="-14 -14 428 588" className="mx-auto block w-full max-w-[26rem]" role="img" aria-label="Portrait of Manish Parihar">
              <defs>
                <clipPath id="phone-frame"><path d={FRAME} /></clipPath>
              </defs>
              <g clipPath="url(#phone-frame)">
                <image href={portrait} x="-104" y="-14" width="608" height="608" className="window-photo" />
              </g>
              <path d={FRAME} fill="none" stroke="#ffb52e" strokeWidth="11" strokeLinejoin="round" pathLength="1" className="window-trim" />
              <rect x="155" y="28" width="90" height="24" rx="12" fill="#0b1029" />
            </svg>
          </Reveal>
          <div className="md:col-span-7">
            <h2 className="sr-only">About</h2>
            <Statement />
            <p className="mt-10 max-w-[38rem] text-muted">
              I studied computer science and have been building Flutter apps professionally since
              November 2022. These days I look after projects for US clients, working independently
              and handling the whole run, from the first build to the store listing.
            </p>
          </div>
        </div>

        <div id="skills" className="mt-28 md:mt-44">
          <h3 className="title-xl">What I work with</h3>
          <dl className="mt-10 border-b border-line md:mt-16">
            {toolkit.map(({ area, tools, where }) => (
              <div key={area} className="skill-row">
                <dt className="text-2xl leading-tight font-semibold tracking-tight md:col-span-4 md:text-[1.75rem]">{area}</dt>
                <dd className="md:col-span-5">{tools}</dd>
                <dd className="skill-where md:col-span-3">
                  <span className="md:sr-only">Used in: </span>{where}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
