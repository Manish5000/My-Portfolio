import { useEffect, useRef, useState } from 'react'

/** Whether the element is on screen. With `once`, stays true after the first time. */
export function useInView({ once = true, rootMargin = '0px 0px -12% 0px' } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting)
        if (entry.isIntersecting && once) observer.disconnect()
      },
      { rootMargin },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [once, rootMargin])

  return [ref, inView]
}
