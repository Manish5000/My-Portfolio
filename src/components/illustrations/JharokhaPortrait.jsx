import portrait from '../../assets/profile.webp'
import { useJodhpurTime } from '../../hooks/useJodhpurTime'

// A cusped window arch, as seen on the old houses of Jodhpur.
const ARCH =
  'M20 560V236h-8a54 54 0 0 1 22-80 52 52 0 0 1 50-68 50 50 0 0 1 62-46q38-4 54-34q16 30 54 34a50 50 0 0 1 62 46 52 52 0 0 1 50 68 54 54 0 0 1 22 80h-8V560z'

/**
 * Manish's portrait set into a painted wall. The shadow the wall throws into
 * the recess follows the time of day in Jodhpur.
 */
export default function JharokhaPortrait({ className = '' }) {
  const { label, hours } = useJodhpurTime()
  const isDay = hours >= 6 && hours <= 18.5
  // -1 at sunrise, 0 at noon, 1 at sunset.
  const sun = isDay ? (hours - 6) / 6.25 - 1 : 0
  const shade = { transform: `translate(${-sun * 26}px, ${30 - Math.abs(sun) * 14}px)` }

  return (
    <figure className={className}>
      <svg viewBox="-14 -14 428 588" className="block h-auto w-full" role="img" aria-label="Portrait of Manish Parihar">
        <defs>
          <clipPath id="arch">
            <path d={ARCH} />
          </clipPath>
        </defs>
        <g clipPath="url(#arch)">
          <image href={portrait} x="-104" y="-14" width="608" height="608" />
          <path
            className="niche-shade"
            style={shade}
            d={`M-200-200H600V800H-200z ${ARCH}`}
            fillRule="evenodd"
            fill="#0c1a3a"
            opacity={isDay ? 0.42 : 0.6}
          />
        </g>
        <path d={ARCH} fill="none" stroke="var(--wall-trim)" strokeWidth="11" strokeLinejoin="round" />
        <path d="M-14 567H414" stroke="var(--wall-trim)" strokeWidth="14" />
      </svg>
      <figcaption className="mt-3 flex justify-between text-base text-white/85">
        <span>Jodhpur, India</span>
        <span>
          <time className="tabular-nums">{label}</time> local
        </span>
      </figcaption>
    </figure>
  )
}
