import { useRef } from 'react'
import { experience } from '../data/portfolio'
import { useScrollFrame } from '../hooks/useScrollFrame'
import Reveal from './Reveal'

export default function Experience() {
  const list = useRef(null)

  // The line draws itself down to wherever the reader has got to.
  useScrollFrame(() => {
    const { top, height } = list.current.getBoundingClientRect()
    const progress = Math.min(1, Math.max(0, (window.innerHeight * 0.65 - top) / height))
    list.current.style.setProperty('--progress', progress.toFixed(3))
  })

  return (
    <section id="experience" className="relative z-10 bg-paper pt-28 pb-24 md:pt-44 md:pb-36">
      <div className="shell">
        <h2 className="title-xl">Experience</h2>
        <ol ref={list} className="timeline mt-14 md:mt-24">
          {experience.map(({ period, role, place, points }) => (
            <Reveal as="li" key={period} className="relative grid gap-x-12 gap-y-5 pb-16 pl-10 last:pb-0 md:grid-cols-12 md:pb-24 md:pl-20">
              <span aria-hidden="true" className="timeline-dot" />
              <div className="md:col-span-6">
                <p className="font-semibold text-accent">{period}</p>
                <h3 className="mt-2 text-[clamp(1.75rem,3.2vw,2.75rem)] leading-[1.05]">{place}</h3>
                <p className="mt-2 text-xl">{role}</p>
              </div>
              {points.length > 0 && (
                <ul className="space-y-4 text-muted md:col-span-6">
                  {points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              )}
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
