import { projects } from '../../data/portfolio'
import { useInView } from '../../hooks/useInView'
import { AnimalLogPhone } from './AnimalLog'
import { JuyoPhone } from './Juyo'
import ProjectLinks from './ProjectLinks'
import { RidersPhone } from './Riders'
import { SharkBetsPhone } from './SharkBets'
import { TutorBitsPhones } from './TutorBits'

const CARDS = [
  { project: projects.riders, Phones: RidersPhone, colors: 'bg-[#8a1c33] text-white', span: 'xl:col-span-12 xl:pr-[9%]' },
  { project: projects.tutorBits, Phones: TutorBitsPhones, colors: 'bg-[#2456c4] text-white', wide: true },
  { project: projects.sharkBets, Phones: SharkBetsPhone, colors: 'bg-[#0b5c66] text-white' },
  { project: projects.juyo, Phones: JuyoPhone, colors: 'bg-[#ff7d6b] text-midnight' },
  { project: projects.animalLog, Phones: AnimalLogPhone, colors: 'bg-[#123f32] text-white', wide: true },
]

function Card({ project, Phones, colors, wide, span = wide ? 'xl:col-span-7' : 'xl:col-span-5' }) {
  const [ref, inView] = useInView({ once: false, rootMargin: '0px 0px -15% 0px' })
  const { title, summary, built, tech } = project

  return (
    <li ref={ref} className={`project-card stage ${inView ? 'is-visible' : ''} ${colors} ${span}`}>
      <div className="min-w-0 max-w-[44rem] flex-1">
        <h3 className="text-[clamp(2rem,3vw,2.75rem)] leading-none">{title}</h3>
        <p className="mt-4 text-lg leading-snug">{summary}</p>
        {built.map((paragraph) => <p key={paragraph} className="mt-3 text-base leading-normal opacity-90">{paragraph}</p>)}
        <p className="mt-4 text-base leading-snug font-semibold">{tech.join(', ')}</p>
        <ProjectLinks project={project} className="mt-5" />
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
