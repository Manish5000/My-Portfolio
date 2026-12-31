import { profile } from '../data/portfolio'
import JharokhaPortrait from './illustrations/JharokhaPortrait'

export default function Hero() {
  return (
    <section id="home" className="bg-wall pt-[4.5rem] text-white">
      <div className="shell grid gap-x-12 gap-y-12 pt-10 pb-12 md:grid-cols-12 md:pt-6 lg:min-h-[min(calc(100svh-4.5rem),52rem)]">
        <div className="flex flex-col md:col-span-7 md:py-8 lg:col-span-8">
          <h1 className="hero-line text-[clamp(3rem,8.3vw,8rem)] leading-[0.92]">
            Flutter apps that reach past Flutter.
          </h1>

          <div className="hero-line mt-8 max-w-[36rem] [animation-delay:90ms] md:mt-auto md:pt-12">
            <p className="text-xl leading-normal md:text-[1.375rem]">
              I’m Manish, a Flutter developer from Jodhpur with 4 years of experience. I take iOS and
              Android apps from first screen to store release, and write the native code when an app needs the sensors,
              health data or background location underneath.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
              <a href="#projects" className="btn bg-white text-midnight hover:bg-marigold">
                See the work
              </a>
              <a href={`mailto:${profile.email}`} className="link">
                Email me
              </a>
              <a href={profile.resume} target="_blank" rel="noreferrer" className="link">
                Résumé (PDF)
              </a>
            </div>
            <p className="mt-8 flex items-center gap-3 text-base">
              <span aria-hidden="true" className="size-2.5 rounded-full bg-marigold" />
              Open to select opportunities
            </p>
          </div>
        </div>

        <div className="hero-line [animation-delay:160ms] md:col-span-5 md:self-end lg:col-span-4">
          <JharokhaPortrait className="mx-auto max-w-[21rem] md:mr-0 md:max-w-none" />
        </div>
      </div>
    </section>
  )
}
