import { useInView } from '../../hooks/useInView'

/** One full-height project. Panels stack: each slides up over the one before. */
export default function ProjectPanel({ project, colors, art, phones, flip = false, children }) {
  const [ref, inView] = useInView({ once: false, rootMargin: '0px 0px -25% 0px' })
  const { title, summary, built, tech, links = [] } = project

  return (
    <article ref={ref} className={`panel stage ${inView ? 'is-visible' : ''}`}>
      <div className={`panel-inner ${colors}`}>
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">{art}</div>
        <div className="shell relative grid items-center gap-x-12 gap-y-12 lg:grid-cols-12">
          <div className={`panel-text lg:col-span-7 ${flip ? 'lg:order-2 lg:col-span-6 lg:col-start-7' : ''}`}>
            <h3 className="text-[clamp(2.75rem,6vw,6rem)] leading-[0.92]">{title}</h3>
            <p className="mt-6 max-w-[34rem] text-xl leading-snug md:text-2xl md:leading-snug">{summary}</p>
            {built.map((paragraph) => (
              <p key={paragraph} className="mt-4 max-w-[36rem] opacity-90">{paragraph}</p>
            ))}
            <p className="mt-5 max-w-[36rem] text-base font-semibold">{tech.join(', ')}</p>
            {links.length > 0 && (
              <ul className="mt-5 flex flex-wrap gap-6">
                {links.map(({ label, href }) => (
                  <li key={href}>
                    <a href={href} target="_blank" rel="noreferrer" className="link">{label}</a>
                  </li>
                ))}
              </ul>
            )}
            {children}
          </div>
          <div className={`panel-phones flex justify-center lg:col-span-5 ${flip ? 'lg:order-1 lg:col-span-6' : ''}`}>
            {phones}
          </div>
        </div>
      </div>
    </article>
  )
}
