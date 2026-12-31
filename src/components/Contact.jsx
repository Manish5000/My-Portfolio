import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'
import Reveal from './Reveal'

function CopyEmail() {
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    if (status === 'idle') return
    const timer = setTimeout(() => setStatus('idle'), 2500)
    return () => clearTimeout(timer)
  }, [status])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setStatus('copied')
    } catch {
      setStatus('failed')
    }
  }

  const label = { idle: 'Copy address', copied: 'Copied', failed: 'Couldn’t copy' }[status]

  return (
    <button type="button" onClick={copy} className="link">
      <span aria-live="polite">{label}</span>
    </button>
  )
}

/** The site has no backend, so the form hands a finished draft to the visitor's email app. */
function MessageForm() {
  const compose = (event) => {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const subject = encodeURIComponent(`Hello from ${name}`)
    const body = encodeURIComponent(`${data.get('message').trim()}\n\n${name}`)
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
  }

  return (
    <form onSubmit={compose} className="space-y-5">
      <div>
        <label htmlFor="name" className="field-label">Your name</label>
        <input id="name" name="name" autoComplete="name" required pattern=".*\S.*" title="Enter your name" className="field" />
      </div>
      <div>
        <label htmlFor="message" className="field-label">What are you working on?</label>
        <textarea id="message" name="message" rows={4} required className="field resize-y" />
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-1">
        <button type="submit" className="btn bg-marigold text-midnight hover:bg-white">
          Write the email
        </button>
        <p className="text-base">Opens a draft in your email app.</p>
      </div>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="relative z-10 flex min-h-svh flex-col justify-center pt-28 pb-8 md:pb-12">
      <div className="shell">
        {/* On wide screens the backdrop's phone sits to the right, so everything stays left of it. */}
        <div className="lg:max-w-[58vw] 2xl:max-w-[62rem]">
          <h2 className="max-w-[9em] text-[clamp(2.6rem,5.6vw,6rem)] leading-[0.95] font-bold text-white in-data-[theme=light]:text-midnight">
            Have an app that needs building?
          </h2>
          <Reveal className="mt-10 grid gap-10 rounded-3xl bg-night p-6 text-white sm:p-8 md:grid-cols-[4fr_5fr] lg:p-10">
            <div className="flex flex-col justify-between gap-8">
              <p className="max-w-[28rem] text-xl leading-normal">
                Tell me what it has to do, and which part worries you most. Email is the best way to
                reach me.
              </p>
              <div>
                <a href={`mailto:${profile.email}`} className="link text-[clamp(1.1rem,1.5vw,1.4rem)] font-semibold tracking-tight">
                  {profile.email}
                </a>
                <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
                  <CopyEmail />
                  <a href={profile.phone.href} className="link">{profile.phone.label}</a>
                </div>
              </div>
            </div>
            <MessageForm />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
