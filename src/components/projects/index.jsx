import { useRef } from 'react'
import { useScrollFrame } from '../../hooks/useScrollFrame'
import Carava from './Carava'
import JugglingClub from './JugglingClub'
import MoreProjects from './MoreProjects'
import Riders from './Riders'

export default function Projects() {
  const stack = useRef(null)

  // As a panel is covered by the next one, it sinks back slightly.
  useScrollFrame(() => {
    const panels = [...stack.current.querySelectorAll('.panel')]
    const tops = panels.map((panel) => panel.getBoundingClientRect().top)
    panels.forEach((panel, i) => {
      const next = tops[i + 1] ?? window.innerHeight
      const covered = Math.min(1, Math.max(0, 1 - next / window.innerHeight))
      panel.style.setProperty('--covered', covered.toFixed(3))
    })
  })

  // Tabbing into a pinned panel that is covered (or not there yet) brings it up.
  const revealFocused = ({ target }) => {
    if (!target.matches(':focus-visible')) return
    const panels = [...stack.current.querySelectorAll('.panel')]
    const index = panels.findIndex((panel) => panel.contains(target))
    if (getComputedStyle(panels[index]).position !== 'sticky') return
    const start = stack.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: start + panels[index].offsetHeight * index })
  }

  return (
    <section id="projects" className="relative z-10 bg-paper">
      <div className="shell flex flex-wrap items-end justify-between gap-x-12 gap-y-6 pt-28 pb-16 md:pt-40 md:pb-24">
        <h2 className="title-xl max-w-[11em]">Three apps, and how they work</h2>
        <p className="max-w-[24rem] text-muted">
          I drew these screens to explain each app, so they aren’t screenshots. Several respond when you tap.
        </p>
      </div>
      <div ref={stack} onFocus={revealFocused}>
        <Carava />
        <JugglingClub />
        <Riders />
      </div>
      <MoreProjects />
    </section>
  )
}
