/** Store links, plus plain labels for anything not out yet. */
export default function ProjectLinks({ project: { title, links = [] }, className = '' }) {
  if (links.length === 0) return null

  return (
    <ul className={`flex flex-wrap items-center gap-3 text-base font-semibold ${className}`}>
      {links.map(({ label, href }) => (
        <li key={label}>
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" className="store-link">
              <span className="sr-only">{title} on </span>{label}
              <svg viewBox="0 0 12 12" className="size-[0.7em]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M2 10 10 2M3.5 2H10V8.5" />
              </svg>
            </a>
          ) : (
            <span className="inline-block py-2 pr-2">{label}</span>
          )}
        </li>
      ))}
    </ul>
  )
}
