import { LuArrowUpRight } from 'react-icons/lu'

export default function ExternalLink({ href, children, className = '', label }) {
  const external = /^https?:/.test(href)

  return (
    <a
      href={href}
      className={`link ${className}`}
      target={external ? '_blank' : undefined}
      rel={external ? 'noreferrer' : undefined}
      aria-label={label}
    >
      {children}
      {external && <LuArrowUpRight aria-hidden="true" />}
      {external && !label && <span className="sr-only"> (abre em nova aba)</span>}
    </a>
  )
}
