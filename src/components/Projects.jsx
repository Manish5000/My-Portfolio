import { projects } from '../data/portfolio'
import AnimalDetection from './illustrations/AnimalDetection'
import CrashTimeline from './illustrations/CrashTimeline'
import DayChart from './illustrations/DayChart'
import SharedRide from './illustrations/SharedRide'
import SlotBooking from './illustrations/SlotBooking'
import VideoFeed from './illustrations/VideoFeed'
import Reveal from './Reveal'

function ProjectMeta({ tech, links = [], className = 'text-muted' }) {
  return (
    <div className="mt-6">
      <p className={`text-base ${className}`}>{tech.join(', ')}</p>
      {links.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-6">
          {links.map(({ label, href }) => (
            <li key={href}>
              <a href={href} target="_blank" rel="noreferrer" className="link">{label}</a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

function ProjectText({ project, className = '' }) {
  return (
    <div className={className}>
      <h3 className="title-lg">{project.title}</h3>
      <p className="mt-4 text-xl leading-snug">{project.summary}</p>
      {project.built && <p className="mt-4 text-muted">{project.built}</p>}
      <ProjectMeta tech={project.tech} links={project.links} />
    </div>
  )
}

export default function Projects() {
  const { riders, carava, tutorBits, sharkBets, juyo, animalLog } = projects

  return (
    <section id="projects">
      <div className="shell grid items-end gap-x-12 gap-y-5 pt-24 pb-12 md:grid-cols-12 md:pt-32 md:pb-16">
        <h2 className="title-xl md:col-span-7">Six apps, and how they work</h2>
        <p className="text-muted md:col-span-5 lg:col-span-4 lg:col-start-9">
          The visuals are small drawings that explain each app. Some respond to you. None are screenshots.
        </p>
      </div>

      <article className="bg-night py-16 text-white md:py-24">
        <div className="shell">
          <div className="grid gap-x-12 gap-y-8 md:grid-cols-12">
            <div className="md:col-span-7">
              <h3 className="title-xl">{riders.title}</h3>
              <p className="mt-6 max-w-[34rem] text-xl leading-snug md:text-2xl md:leading-snug">{riders.summary}</p>
            </div>
            <div className="text-white/80 md:col-span-5 md:pt-2">
              <p>{riders.problem}</p>
              <p className="mt-4">{riders.built}</p>
              <ProjectMeta tech={riders.tech} links={riders.links} className="text-white/75" />
            </div>
          </div>
          <div className="mt-14 md:mt-20">
            <CrashTimeline />
          </div>
        </div>
      </article>

      <div className="shell grid gap-y-24 py-20 md:gap-y-36 md:py-32">
        <Reveal as="article">
          <div className="grid gap-x-12 gap-y-6 md:grid-cols-12">
            <div className="md:col-span-5">
              <h3 className="title-lg">{carava.title}</h3>
              <p className="mt-4 text-xl leading-snug">{carava.summary}</p>
            </div>
            <div className="md:col-span-7 lg:col-span-6 lg:col-start-7">
              <p className="text-muted">{carava.built}</p>
              <p className="mt-4 text-muted">{carava.trust}</p>
              <ProjectMeta tech={carava.tech} links={carava.links} />
            </div>
          </div>
          <div className="mt-10 md:mt-14">
            <SharedRide />
          </div>
        </Reveal>

        <Reveal as="article" className="grid items-center gap-x-16 gap-y-9 md:grid-cols-12">
          <div className="md:col-span-7">
            <SlotBooking />
          </div>
          <ProjectText project={tutorBits} className="md:col-span-5" />
        </Reveal>

        <Reveal as="article" className="grid gap-x-16 gap-y-9 md:grid-cols-12">
          <ProjectText project={sharkBets} className="md:col-span-5 md:self-end md:pb-12" />
          <div className="-order-1 md:order-none md:col-span-7">
            <VideoFeed />
          </div>
        </Reveal>

        <div className="grid gap-x-16 gap-y-24 md:grid-cols-12">
          <Reveal as="article" className="md:col-span-7">
            <DayChart />
            <ProjectText project={juyo} className="mt-8" />
          </Reveal>
          <Reveal as="article" className="md:col-span-5 md:mt-32">
            <AnimalDetection />
            <ProjectText project={animalLog} className="mt-8" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
