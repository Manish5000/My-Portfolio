import { profile } from '../data/portfolio'

const HEADLINE = [
  ['Mobile apps,'],
  ['built ', 'end to end.'], // the second part is highlighted
]

export default function Hero() {
  return (
    <section id="home" className="relative z-10 flex min-h-svh flex-col">
      <div className="shell flex flex-1 flex-col justify-between gap-10 pt-28 pb-6 md:pt-32 md:pb-10">
        <h1 className="hero-title text-[clamp(2.75rem,7vw,7.75rem)] leading-[0.98] text-white in-data-[theme=light]:text-midnight">
          {HEADLINE.map(([text, highlight], i) => (
            <span key={text} className="line-mask">
              <span style={{ '--i': i }}>
                {text}{highlight && <em>{highlight}</em>}{' '}
              </span>
            </span>
          ))}
        </h1>

        <div className="hero-card max-w-[34rem]">
          <div className="p-5 sm:p-6 md:p-8">
            <p className="text-xl leading-snug font-semibold tracking-tight text-balance md:text-[1.625rem]">
              I’m Manish Parihar, a Flutter developer with 4&nbsp;years of experience.
            </p>
            <p className="mt-2 text-base leading-normal text-muted sm:mt-3 sm:text-lg">
              I take iOS and Android apps from first screen to store release, including the native code
              underneath.
            </p>
            <div className="hero-actions mt-5 flex flex-wrap gap-2 sm:mt-6 sm:gap-3">
              <a href="#projects" className="btn gap-2.5 bg-marigold text-midnight hover:bg-white in-data-[theme=light]:hover:bg-midnight in-data-[theme=light]:hover:text-white">
                See the work
                <svg viewBox="0 0 12 12" className="-mt-1 hidden size-[0.75em] sm:block" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M6 1v10M1.8 6.8 6 11l4.2-4.2" />
                </svg>
              </a>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="btn btn-outline">Resume</a>
              <a href={`mailto:${profile.email}`} className="btn btn-outline">Email me</a>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-(--card-line) px-5 py-3 text-base sm:px-6 sm:py-4 md:px-8">
            <p className="flex items-center gap-3">
              <span aria-hidden="true" className="status-dot" />
              Open to select opportunities
            </p>
            <p className="hidden gap-5 sm:flex">
              <a href={profile.github} target="_blank" rel="noreferrer" className="link">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="link">LinkedIn</a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
