import { useEffect, useRef, useState } from 'react'
import dark from '../assets/workspace-dark.webp'
import darkTall from '../assets/workspace-dark-tall.webp'
import light from '../assets/workspace-light.webp'
import lightTall from '../assets/workspace-light-tall.webp'
import { useScrollFrame } from '../hooks/useScrollFrame'

const clamp = (value) => Math.min(1, Math.max(0, value))

/**
 * The 3D scene of an app being built, fixed behind the page and visible through
 * the hero and contact sections. A still image stands in until it loads, or if
 * WebGL is missing.
 */
export default function WorkspaceBackdrop({ theme }) {
  const canvas = useRef(null)
  const workspace = useRef(null)
  const latestTheme = useRef(theme)
  const [ready, setReady] = useState(false)

  const syncScroll = () => {
    if (!workspace.current) return
    const height = window.innerHeight
    const contact = height - document.getElementById('contact').getBoundingClientRect().top
    workspace.current.setScroll(clamp(window.scrollY / height), contact > 0 ? 1 : 0)
    if (window.scrollY < height || contact > 0) workspace.current.start()
    else workspace.current.stop()
  }

  useScrollFrame(syncScroll)

  useEffect(() => {
    latestTheme.current = theme
    workspace.current?.setTheme(theme)
  }, [theme])

  useEffect(() => {
    let cancelled = false
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onResize = () => {
      const { bottom } = document.querySelector('#home h1').getBoundingClientRect()
      workspace.current?.resize((bottom + window.scrollY) / window.innerHeight)
    }
    const onPointer = (event) => {
      if (event.pointerType !== 'mouse') return
      const x = (event.clientX / window.innerWidth) * 2 - 1
      const y = (event.clientY / window.innerHeight) * 2 - 1
      workspace.current?.setPointer(x, y, true)
    }
    const onLeave = () => workspace.current?.setPointer(0, 0, false)

    import('../scene/workspace')
      .then(({ createWorkspace }) => {
        if (cancelled) return
        workspace.current = createWorkspace(canvas.current, { theme: latestTheme.current, still })
        onResize()
        syncScroll()
        setReady(true)
        // The headline can wrap differently once its typeface arrives.
        document.fonts.ready.then(onResize)
      })
      .catch(() => {
        // No WebGL, or the chunk failed to load: the still image stays.
      })

    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onPointer, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      cancelled = true
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      workspace.current?.dispose()
      workspace.current = null
    }
  }, [])

  const [wide, tall] = theme === 'dark' ? [dark, darkTall] : [light, lightTall]

  return (
    <div aria-hidden="true" className="fixed inset-0 z-0 overflow-hidden bg-[#142a6e] in-data-[theme=light]:bg-[#dfeaff]">
      <picture>
        <source media="(max-aspect-ratio: 1/1)" srcSet={tall} />
        <img src={wide} alt="" fetchPriority="high" className="absolute inset-0 size-full object-cover object-right portrait:object-center" />
      </picture>
      <canvas
        ref={canvas}
        className={`absolute inset-0 size-full transition-opacity duration-700 ${ready ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
