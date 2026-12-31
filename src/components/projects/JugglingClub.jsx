import { useState } from 'react'
import { projects } from '../../data/portfolio'
import Phone from '../Phone'
import ProjectPanel from './ProjectPanel'

const GOAL = 5

function Ball({ className }) {
  return (
    <svg viewBox="-50 -50 100 100" className={className} aria-hidden="true">
      <circle r="47" fill="#fff" stroke="#15203a" strokeWidth="4" />
      <path d="M0-17 16-5 10 14H-10L-16-5z" fill="#15203a" />
      <g stroke="#15203a" strokeWidth="4">
        {[0, 72, 144, 216, 288].map((turn) => (
          <g key={turn} transform={`rotate(${turn})`}>
            <path d="M0-17V-34" />
            <path d="M-13-45 0-34 13-45z" fill="#15203a" strokeLinejoin="round" />
          </g>
        ))}
      </g>
    </svg>
  )
}

/** Recording a skill: each tap on the ball is one more touch. */
function JugglingPhone() {
  const [touches, setTouches] = useState(0)
  const done = touches >= GOAL

  return (
    <Phone className="phone-tilt-right" screen="bg-[#03202f] text-white">
      <svg viewBox="0 0 280 600" preserveAspectRatio="xMidYMax slice" className="absolute inset-0 size-full" aria-hidden="true">
        <path d="M0 470H280V600H0z" fill="#3db24b" />
        <path d="M0 470H280M-20 600 60 470M300 600 220 470" stroke="#fff" strokeWidth="4" opacity=".55" />
        <path d="M24 130V96H58M222 96h34v34M256 410v34h-34M58 444H24v-34" fill="none" stroke="#fff" strokeWidth="4" opacity=".6" />
        <g key={touches} className={touches ? 'juggle-leg' : ''}>
          <path d="M-20 330 78 392 88 484" fill="none" stroke="#c98a5e" strokeWidth="34" strokeLinejoin="round" />
          <path d="M80 432 88 484" fill="none" stroke="#fff" strokeWidth="38" />
          <path d="M68 478h42c10 14 34 14 52 22 8 4 8 16 0 16H68z" fill="#ff2a4d" />
        </g>
      </svg>

      <div className="absolute inset-x-[1.2em] top-[3.5em] flex justify-between font-semibold" aria-hidden="true">
        <span className="flex items-center gap-[0.5em]"><span className="size-[0.7em] rounded-full bg-[#ff2a4d]" />REC</span>
        <span>60 FPS</span>
      </div>
      <div className="absolute inset-x-0 top-[6.6em] text-center">
        <p className="text-[4.2em] leading-none font-semibold tabular-nums" aria-hidden="true">{touches}</p>
        <p aria-live="polite"><span className="sr-only">{touches} </span>{touches === 1 ? 'touch' : 'touches'} of {GOAL}</p>
      </div>

      <button
        type="button"
        aria-label="Tap the ball"
        disabled={done}
        onClick={() => setTouches((count) => count + 1)}
        className="absolute bottom-[4.4em] left-[45%] size-[4.8em] rounded-full"
      >
        <span key={touches} className={`block ${touches ? 'juggle-ball' : ''}`}><Ball className="block w-full" /></span>
      </button>

      {done && (
        <div className="toast absolute inset-x-[1em] bottom-[1.2em] rounded-[1.2em] bg-white p-[1.1em] text-midnight">
          <p className="text-[1.3em] font-semibold leading-tight">Skill complete</p>
          <p className="leading-snug">Ready to send for review</p>
          <button type="button" onClick={() => setTouches(0)} className="mt-[0.8em] h-[2.9em] w-full rounded-[0.7em] bg-[#0a4fe0] font-semibold text-white transition-colors hover:bg-midnight">
            Go again
          </button>
        </div>
      )}
    </Phone>
  )
}

export default function JugglingClub() {
  return (
    <ProjectPanel
      flip
      project={projects.jugglingClub}
      colors="bg-[#0a4fe0] text-white"
      phones={<JugglingPhone />}
      art={
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="size-full" fill="none" stroke="#2163ee" strokeWidth="46">
          <path d="M-60 940C60 160 300 160 420 940M420 940C520 380 720 380 820 940M820 940C940 60 1240 60 1360 940" />
        </svg>
      }
    >
      <p className="mt-6 text-base">Tap the ball to keep it up. Five touches completes the skill.</p>
    </ProjectPanel>
  )
}
