import { useEffect, useState } from 'react'

/** Id of the section crossing the upper part of the viewport, or null. */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null)

  useEffect(() => {
    const visible = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (isIntersecting) visible.add(target.id)
          else visible.delete(target.id)
        }
        setActive(ids.find((id) => visible.has(id)) ?? null)
      },
      { rootMargin: '-35% 0px -64% 0px' },
    )
    for (const id of ids) observer.observe(document.getElementById(id))
    return () => observer.disconnect()
  }, [ids])

  return active
}
