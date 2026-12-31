/** A phone frame. Everything inside is sized in em, so font-size scales it whole. */
export default function Phone({ children, className = '', screen = 'bg-midnight text-white' }) {
  return (
    <div className={`phone ${className}`}>
      <div className={`phone-screen ${screen}`}>{children}</div>
      <span className="phone-island" aria-hidden="true" />
    </div>
  )
}
