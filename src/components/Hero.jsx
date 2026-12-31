import { profile } from '../data/portfolio'

const HEADLINE = ['Flutter apps that', 'reach past Flutter.']

export default function Hero() {
  return (
    <section id="home" className="relative z-10 flex min-h-svh flex-col">
      <div className="shell flex flex-1 flex-col justify-between gap-10 pt-28 pb-6 md:pt-32 md:pb-10">
        <h1 className="hero-title text-[clamp(2.6rem,7.2vw,7.5rem)] leading-[0.95] font-bold text-white in-data-[theme=light]:text-midnight">
          {HEADLINE.map((line, i) => (
            <span key={line} className="line-mask">
              <span style={{ '--i': i }}>{line} </span>
            </span>
          ))}
        </h1>

        <div className="hero-card max-w-[34rem] rounded-2xl bg-night p-6 text-white md:p-8">
          <p className="text-lg leading-normal md:text-xl md:leading-normal">
            I’m Manish Parihar, a Flutter developer with 4 years of experience. I take iOS and Android
            apps from first screen to store release, including the native code underneath.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a href="#projects" className="btn bg-marigold text-midnight hover:bg-white">See the work</a>
            <a href={`mailto:${profile.email}`} className="link">Email me</a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="link">Résumé</a>
          </div>
          <p className="mt-6 flex items-center gap-3 text-base">
            <span aria-hidden="true" className="status-dot" />
            Open to select opportunities
          </p>
        </div>
      </div>
    </section>
  )
}
