import { projects } from '../../data/portfolio'
import Phone from '../Phone'
import ProjectPanel from './ProjectPanel'

function Fox() {
  return (
    <g>
      <path d="M130 70 190 120 144 168zM270 70 210 120 256 168z" fill="#d9682b" />
      <path d="M142 92 172 120 148 144zM258 92 228 120 252 144z" fill="#231a2e" />
      <path d="M172 112h56l42 62-70 82-70-82z" fill="#ff8f3c" />
      <path d="M130 174 184 186 200 256zM270 174 216 186 200 256z" fill="#fff" />
      <g className="fox-eyes"><path d="M157 160 180 168 170 176zM243 160 220 168 230 176z" fill="#231a2e" /></g>
      <path d="M188 238h24l-12 18z" fill="#231a2e" />
    </g>
  )
}

const LEAF = 'M0 0C60-90 190-120 320-80 260 30 130 70 0 0z'

export default function AnimalLog() {
  return (
    <ProjectPanel
      flip
      project={projects.animalLog}
      colors="bg-[#123f32] text-white"
      phones={
        <Phone className="phone-tilt-right" screen="bg-[#8fd0a5] text-midnight">
          <svg viewBox="60 -120 280 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full" aria-hidden="true">
            <circle cx="270" cy="-10" r="42" fill="#fff3cf" />
            <path d="M40 210 150 90l90 80 60-50 80 90v300H40z" fill="#4fa577" />
            <path d="M200 236c70 0 96 90 100 250H100c4-160 30-250 100-250z" fill="#ff8f3c" />
            <path d="M200 256c36 20 44 100 46 230h-92c2-130 10-210 46-230z" fill="#fff" />
            <Fox />
            <path d="M40 360c40-30 60 20 100 0s60 30 110 6 70 20 110-6v140H40z" fill="#1d6b4c" />
            <g className="scan-line"><path d="M84 20H316" stroke="#fff" strokeWidth="3" /></g>
            <path className="detect-frame" d="M104 84V52h32M264 52h32v32M296 242v32h-32M136 274h-32v-32" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div aria-hidden="true" className="detect-card absolute inset-x-[1em] bottom-[1.2em] rounded-[1.2em] bg-white p-[1.1em]">
            <p className="text-[1.4em] font-semibold leading-tight">Fox</p>
            <p className="leading-snug">Detected from your photo</p>
          </div>
        </Phone>
      }
      art={
        <svg viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" className="size-full">
          {[[-40, 860, 1.8, -28, '#1a5342'], [120, 960, 1.6, -62, '#0d3227'], [1180, 930, 2, -70, '#1a5342'], [1060, 990, 1.5, -36, '#0d3227'], [1500, 160, 1.9, 155, '#0d3227'], [1380, -40, 1.7, 110, '#1a5342'], [-30, 80, 1.3, 30, '#0d3227']].map(([x, y, scale, turn, fill], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${turn}) scale(${scale})`}>
              <path d={LEAF} fill={fill} className="leaf" style={{ '--i': i }} />
            </g>
          ))}
        </svg>
      }
    />
  )
}
