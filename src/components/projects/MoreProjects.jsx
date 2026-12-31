import { projects } from '../../data/portfolio'
import { useInView } from '../../hooks/useInView'
import { AnimalLogPhone } from './AnimalLog'
import { JuyoPhone } from './Juyo'
import { SharkBetsPhone } from './SharkBets'
import { TutorBitsPhones } from './TutorBits'

const CARDS = [
  { project: projects.tutorBits, Phones: TutorBitsPhones, colors: 'bg-[#2456c4] text-white', wide: true },
  { project: projects.sharkBets, Phones: SharkBetsPhone, colors: 'bg-[#0b5c66] text-white' },
  { project: projects.juyo, Phones: JuyoPhone, colors: 'bg-[#ff7d6b] text-midnight' },
  { project: projects.animalLog, Phones: AnimalLogPhone, colors: 'bg-[#123f32] text-white', wide: true },
]

function Card({ project, Phones, colors, wide }) {
  const [ref, inView] = useInView({ once: false, rootMargin: '0px 0px -15% 0px' })
  const { title, summary, built, tech, links = [] } = project

  return (
    <li ref={ref} className={`project-card stage ${inView ? 'is-visible' : ''} ${colors} ${wide ? 'xl:col-span-7' : 'xl:col-span-5'}`}>
      <div className="min-w-0 flex-1">
        <h3 className="text-[clamp(2rem,3vw,2.75rem)] leading-none">{title}</h3>
        <p className="mt-4 text-lg leading-snug">{summary}</p>
        {built.map((paragraph) => <p key={paragraph} className="mt-3 text-base leading-normal opacity-90">{paragraph}</p>)}
        <p className="mt-4 text-base leading-snug font-semibold">{tech.join(', ')}</p>
        {links.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-5">
            {links.map(({ label, href }) => (
              <li key={href}><a href={href} target="_blank" rel="noreferrer" className="link">{label}</a></li>
            ))}
          </ul>
        )}
      </div>
      <div className="project-card-phones"><Phones /></div>
    </li>
  )
}

export default function MoreProjects() {
  return (
    <div className="shell pt-28 md:pt-40">
      <h2 className="title-xl">More projects</h2>
      <ul className="mt-10 grid gap-5 md:mt-16 xl:grid-cols-12">
        {CARDS.map((card) => <Card key={card.project.title} {...card} />)}
      </ul>
    </div>
  )
}
