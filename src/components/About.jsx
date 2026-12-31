import { toolkit } from '../data/portfolio'

export default function About() {
  return (
    <section id="about" className="border-t border-line bg-raised py-20 md:py-32">
      <div className="shell">
        <div className="grid gap-x-12 gap-y-8 md:grid-cols-12">
          <h2 className="title-xl md:col-span-5">About</h2>
          <div className="space-y-6 md:col-span-7">
            <p className="text-2xl leading-snug md:text-[1.75rem]">
              The blue on this page comes from home. Jodhpur’s old city is painted in it, and the
              window I’m standing in up top is borrowed from the same streets.
            </p>
            <p className="max-w-[40rem] text-muted">
              I studied computer science there, then started building Flutter apps for a living in
              November 2022, 4 years ago. These days I look after projects for US clients, working independently
              and handling the whole run, from the first build to the store listing.
            </p>
            <p className="max-w-[40rem] text-muted">
              A good share of that work happens where Flutter hands over to the phone: a sensor
              that has to notice a crash, a location that keeps updating in the background, health
              data that only the operating system can give you.
            </p>
          </div>
        </div>

        <div id="skills" className="mt-20 md:mt-28">
          <h3 className="title-lg">What I work with</h3>
          <dl className="mt-8">
            {toolkit.map(({ area, tools, where }) => (
              <div key={area} className="grid gap-x-12 gap-y-1 border-t border-line py-5 md:grid-cols-12">
                <dt className="font-semibold md:col-span-3">{area}</dt>
                <dd className="md:col-span-6">{tools}</dd>
                <dd className="text-muted md:col-span-3">
                  <span className="md:sr-only">Used in: </span>
                  {where}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
