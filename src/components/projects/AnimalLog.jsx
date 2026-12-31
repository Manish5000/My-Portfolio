import Phone from '../Phone'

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

export function AnimalLogPhone() {
  return (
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
  )
}
