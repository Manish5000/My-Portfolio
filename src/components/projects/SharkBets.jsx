import { useState } from 'react'
import { projects } from '../../data/portfolio'
import Phone from '../Phone'
import ProjectPanel from './ProjectPanel'

const wave = (y, depth) => `M0 ${y}${'q60-34 120 0t120 0'.repeat(12)}V${depth}H0z`
const FIN = 'M0 120C16 60 48 18 108 0c-12 44-2 88 26 120z'

const CLIPS = [
  { sky: '#ffb52e', sea: '#e5533d', deep: '#8d2340' },
  { sky: '#9fe3dc', sea: '#0f8a8c', deep: '#064a55' },
  { sky: '#ff8f9b', sea: '#5a3fa0', deep: '#2a1c63' },
]

function Clip({ sky, sea, deep, index }) {
  return (
    <svg viewBox="0 0 280 600" preserveAspectRatio="xMidYMid slice" className="block h-full w-full shrink-0" style={{ '--i': index }}>
      <rect width="280" height="600" fill={sky} />
      <circle cx={[200, 80, 150][index]} cy="170" r="46" fill="#fff" opacity=".85" />
      <g className="clip-fin"><path d={FIN} transform="translate(0 250)" fill={deep} /></g>
      <path d={wave(350, 700)} className="wave" fill={sea} />
      <path d={wave(440, 700)} className="wave wave-back" fill={deep} />
    </svg>
  )
}

export default function SharkBets() {
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)

  return (
    <div data-playing={playing} className="contents">
      <ProjectPanel
        flip
        project={projects.sharkBets}
        colors="bg-[#0b5c66] text-white"
        phones={
          <Phone className="phone-tilt-right">
            <div className="feed absolute inset-0" aria-hidden="true">
              {[...CLIPS, CLIPS[0]].map((clip, i) => <Clip key={i} {...clip} index={i % 3} />)}
            </div>
            <div className="absolute inset-x-[1.2em] bottom-[1.6em] h-[0.3em] overflow-hidden rounded-full bg-white/40" aria-hidden="true">
              <span className="clip-progress block h-full bg-white" />
            </div>
          </Phone>
        }
        art={
          <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMax slice" className="size-full">
            <g className="shark-swim"><path d={FIN} transform="translate(0 600) scale(1.5)" fill="#04363e" /></g>
            <path d={wave(745, 950)} className="wave" fill="#0a4f5a" />
            <path d={wave(815, 950)} className="wave wave-back" fill="#073f49" />
          </svg>
        }
      >
        <button type="button" onClick={() => setPlaying((value) => !value)} className="link mt-6">
          {playing ? 'Pause the videos' : 'Play the videos'}
        </button>
      </ProjectPanel>
    </div>
  )
}
