import { useEffect, useState } from 'react'
import { profile } from '../data/portfolio'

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
        <button type="submit" className="btn bg-white text-midnight hover:bg-marigold">
          Write the email
        </button>
        <p className="text-base">Opens a draft in your email app.</p>
      </div>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="bg-wall pt-20 pb-20 text-white md:pt-32 md:pb-28">
      <div className="shell grid gap-x-16 gap-y-16 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="title-xl">Have an app that needs building?</h2>
          <p className="mt-6 max-w-[32rem] text-xl leading-normal">
            Tell me what it has to do, and which part worries you most. Email is the best way to
            reach me.
          </p>
          <p className="mt-10">
            <a href={`mailto:${profile.email}`} className="link text-[clamp(1.25rem,2.6vw,2rem)] font-semibold tracking-tight">
              {profile.email}
            </a>
          </p>
          <div className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
            <CopyEmail />
            <a href={profile.phone.href} className="link">{profile.phone.label}</a>
          </div>
        </div>
        <div className="md:col-span-5">
          <MessageForm />
        </div>
      </div>
    </section>
  )
}
