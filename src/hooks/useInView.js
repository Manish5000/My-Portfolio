import { useEffect, useRef, useState } from 'react'

/** Becomes true the first time the element scrolls into view, then stays true. */
export function useInView(rootMargin = '0px 0px -12% 0px') {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        setInView(true)
        observer.disconnect()
      },
      { rootMargin },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [rootMargin])

  return [ref, inView]
}
