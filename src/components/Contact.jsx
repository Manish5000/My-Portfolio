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
    <form onSubmit={compose} className="space-y-7">
      <div>
        <label htmlFor="name">Your name</label>
        <input id="name" name="name" autoComplete="name" required pattern=".*\S.*" title="Enter your name" className="field" />
      </div>
      <div>
        <label htmlFor="message">What are you working on?</label>
        <textarea id="message" name="message" rows={4} required className="field resize-y" />
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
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
    <section id="contact" className="relative z-10 flex min-h-svh flex-col justify-between gap-16 pt-32 pb-8 md:pt-40 md:pb-12">
      <div className="shell">
        <h2 className="max-w-[9em] text-[clamp(2.6rem,7.2vw,7.5rem)] leading-[0.95] font-bold text-white in-data-[theme=light]:text-midnight">
          Have an app that needs building?
        </h2>
      </div>
      <div className="shell">
        <Reveal className="grid gap-x-6 gap-y-12 lg:gap-x-16 rounded-2xl bg-night p-6 text-white md:grid-cols-12 md:p-12">
          <div className="flex flex-col justify-between gap-10 md:col-span-6">
            <p className="max-w-[28rem] text-xl leading-normal md:text-2xl md:leading-normal">
              Tell me what it has to do, and which part worries you most. Email is the best way to
              reach me.
            </p>
            <div>
              <a href={`mailto:${profile.email}`} className="link text-[clamp(1.15rem,2.1vw,1.75rem)] font-semibold tracking-tight">
                {profile.email}
              </a>
              <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
                <CopyEmail />
                <a href={profile.phone.href} className="link">{profile.phone.label}</a>
              </div>
            </div>
          </div>
          <div className="md:col-span-6">
            <MessageForm />
          </div>
        </Reveal>
      </div>
    </section>
  )
}
