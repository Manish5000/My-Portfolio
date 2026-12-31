import { profile } from '../data/portfolio'

const links = [
  { label: 'LinkedIn', href: profile.linkedin },
  { label: 'GitHub', href: profile.github },
  { label: 'Résumé', href: profile.resume },
]

export default function Footer() {
  return (
    <footer className="bg-wall text-white">
      <div className="shell">
        <div className="flex flex-col justify-between gap-6 border-t border-white/30 py-8 sm:flex-row">
          <p>© {new Date().getFullYear()} {profile.name}</p>
          <ul className="flex flex-wrap gap-x-7 gap-y-3">
            {links.map(({ label, href }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noreferrer" className="link">{label}</a>
              </li>
            ))}
            <li>
              <a href="#home" className="link">Back to top</a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
