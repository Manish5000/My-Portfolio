import { experience } from '../data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="shell pb-20 md:pb-32">
      <h2 className="title-xl">Experience</h2>
      <ol className="mt-10 md:mt-16">
        {experience.map(({ period, role, place, points }) => (
          <li key={period} className="grid gap-x-12 gap-y-4 border-t border-line py-8 md:grid-cols-12 md:py-10">
            <p className="text-muted md:col-span-3">{period}</p>
            <div className="md:col-span-4">
              <h3 className="text-2xl leading-tight">{role}</h3>
              <p className="mt-1">{place}</p>
            </div>
            {points.length > 0 && (
              <ul className="space-y-3 text-muted md:col-span-5">
                {points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
    </section>
  )
}
