import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, m } from 'motion/react'
import { LuMenu, LuX } from 'react-icons/lu'
import { nav, profile } from '../data/site'
import { Link } from '../lib/router'
import { EASE } from '../lib/motion'
import Avatar from './Avatar'
import ThemeToggle from './ThemeToggle'

function isActive(path, to) {
  if (to === '/') return path === '/'
  return path === to || path.startsWith(`${to}/`)
}

export default function Header({ path }) {
  const [open, setOpen] = useState(false)
  const burgerRef = useRef(null)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return

    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    const onKeyDown = (event) => event.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
      burgerRef.current?.focus({ preventScroll: true })
    }
  }, [open])

  const brand = (
    <Link to="/" className="header__brand" onClick={() => setOpen(false)}>
      <Avatar />
      <span>{profile.shortName}</span>
    </Link>
  )

  return (
    <header className="header">
      <div className="container header__inner">
        {brand}

        <nav className="header__nav" aria-label="Principal">
          <ul className="header__list">
            {nav.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className="header__link"
                  aria-current={isActive(path, item.to) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header__actions">
          <ThemeToggle />
          <button
            type="button"
            ref={burgerRef}
            className="icon-button header__burger"
            aria-label="Abrir menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(true)}
          >
            <LuMenu aria-hidden="true" />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            id="menu"
            className="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18, ease: EASE }}
          >
            <div className="container header__inner">
              {brand}
              <button
                type="button"
                ref={closeRef}
                className="icon-button"
                aria-label="Fechar menu"
                onClick={() => setOpen(false)}
              >
                <LuX aria-hidden="true" />
              </button>
            </div>

            <nav className="container" aria-label="Principal">
              <ul className="menu__list">
                {nav.map((item) => (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className="menu__link"
                      aria-current={isActive(path, item.to) ? 'page' : undefined}
                      onClick={() => setOpen(false)}
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  )
}
