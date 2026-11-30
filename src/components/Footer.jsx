import { profile, socials } from '../data/site'
import ExternalLink from './ui/ExternalLink'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>
          © {new Date().getFullYear()} {profile.displayName}
        </p>

        <ul className="footer__links">
          {socials.map((social) => (
            <li key={social.id}>
              <ExternalLink href={social.href}>{social.label}</ExternalLink>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
