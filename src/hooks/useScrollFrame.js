import { useEffect, useEffectEvent } from 'react'

/** Runs `callback` at most once per frame while the page scrolls or resizes. */
export function useScrollFrame(callback) {
  const run = useEffectEvent(callback)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      run()
    }
    const schedule = () => {
      frame ||= requestAnimationFrame(update)
    }
    schedule()
    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', schedule)
      window.removeEventListener('resize', schedule)
    }
  }, [])
}
