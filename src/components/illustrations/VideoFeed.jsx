import { useState } from 'react'

const REELS = [
  { sky: '#cfe0f5', sea: '#2a549f', deep: '#1b3b75', speed: 9, offset: -3, className: 'mt-16' },
  { sky: '#f5b52e', sea: '#33456f', deep: '#22305a', speed: 12, offset: -6, className: '' },
  { sky: '#8fb2e6', sea: '#1b3b75', deep: '#15203a', speed: 7, offset: -1.5, className: 'mt-28' },
]

const wave = (y) => `M0 ${y}${'q20-14 40 0t40 0'.repeat(5)}V400H0z`

function Reel({ sky, sea, deep, speed, offset, className }) {
  return (
    <svg viewBox="0 0 180 320" className={`block w-full ${className}`} style={{ '--reel': `${speed}s`, '--offset': `${offset}s` }}>
      <rect width="180" height="320" fill={sky} />
      <path className="reel-fin" d="M0 190C8 160 22 138 48 128c-5 22 0 44 12 62z" fill={deep} />
      <path className="reel-wave" d={wave(180)} fill={sea} />
      <path className="reel-wave" d={wave(232)} fill={deep} />
      <rect x="12" y="300" width="156" height="3" fill="#fff" opacity=".35" />
      <rect className="reel-progress" x="12" y="300" width="156" height="3" fill="#fff" style={{ transformBox: 'fill-box' }} />
    </svg>
  )
}

export default function VideoFeed() {
  const [playing, setPlaying] = useState(
    () => !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  return (
    <div>
      <div data-playing={playing} aria-hidden="true" className="grid grid-cols-3 items-start gap-3 sm:gap-5">
        {REELS.map((reel) => (
          <Reel key={reel.sky} {...reel} />
        ))}
      </div>
      <button type="button" onClick={() => setPlaying((value) => !value)} className="link mt-5">
        {playing ? 'Pause all three' : 'Play all three'}
      </button>
    </div>
  )
}
