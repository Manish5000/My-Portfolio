export default function AnimalDetection() {
  return (
    <svg viewBox="0 0 400 320" className="block w-full bg-[#1b3b75]" aria-hidden="true">
      <path d="M0 250 90 205l80 30 110-50 120 45v90H0z" fill="#15203a" />
      {/* Fox, head on */}
      <g>
        <path d="M130 70 190 120 144 168z" fill="#d98a2b" />
        <path d="M270 70 210 120 256 168z" fill="#d98a2b" />
        <path d="M142 92 172 120 148 144z" fill="#15203a" />
        <path d="M258 92 228 120 252 144z" fill="#15203a" />
        <path d="M172 112h56l42 62-70 82-70-82z" fill="#f5b52e" />
        <path d="M130 174 184 186 200 256z" fill="#fff" />
        <path d="M270 174 216 186 200 256z" fill="#fff" />
        <path d="M157 160 180 168 170 176z" fill="#15203a" />
        <path d="M243 160 220 168 230 176z" fill="#15203a" />
        <path d="M188 238h24l-12 18z" fill="#15203a" />
      </g>
      <g className="detect-frame" fill="none" stroke="#fff" strokeWidth="3">
        <path d="M104 84V52h32M264 52h32v32M296 242v32h-32M136 274h-32v-32" />
      </g>
      <text x="104" y="38" fill="#fff" fontSize="19" fontWeight="600">Fox</text>
    </svg>
  )
}
