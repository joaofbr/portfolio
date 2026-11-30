import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { m } from 'motion/react'
import { LuX, LuChevronLeft, LuChevronRight } from 'react-icons/lu'
import { EASE } from '../lib/motion'

export function Shot({ item, onOpen, className = '' }) {
  return (
    <figure className={`shot ${className}`}>
      <button type="button" className="shot__button" onClick={onOpen}>
        <img
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          loading="lazy"
          decoding="async"
        />
        <span className="sr-only">(ampliar)</span>
      </button>
      <figcaption className="shot__caption">{item.label}</figcaption>
    </figure>
  )
}

export function useLightbox(items, title) {
  const [index, setIndex] = useState(-1)
  const close = useCallback(() => setIndex(-1), [])

  const lightbox = (
    <Lightbox items={items} index={index} title={title} onClose={close} onNavigate={setIndex} />
  )

  return [setIndex, lightbox]
}

function Lightbox({ items, index, title, onClose, onNavigate }) {
  const open = index >= 0
  const closeRef = useRef(null)

  const navigate = useCallback(
    (step) => onNavigate((index + step + items.length) % items.length),
    [index, items.length, onNavigate],
  )

  useEffect(() => {
    if (!open) return

    const previousFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    return () => {
      document.body.style.overflow = ''
      previousFocus?.focus?.({ preventScroll: true })
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowRight') navigate(1)
      else if (event.key === 'ArrowLeft') navigate(-1)
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose, navigate])

  if (!open) return null

  const item = items[index]

  return createPortal(
    <m.div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={`${title}: ${item.label}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.15, ease: EASE }}
      onClick={onClose}
    >
      <button
        type="button"
        className="lightbox__button lightbox__close"
        aria-label="Fechar"
        ref={closeRef}
        onClick={onClose}
      >
        <LuX aria-hidden="true" />
      </button>

      {items.length > 1 && (
        <button
          type="button"
          className="lightbox__button lightbox__nav lightbox__nav--prev"
          aria-label="Imagem anterior"
          onClick={(event) => {
            event.stopPropagation()
            navigate(-1)
          }}
        >
          <LuChevronLeft aria-hidden="true" />
        </button>
      )}

      <figure className="lightbox__figure" onClick={(event) => event.stopPropagation()}>
        <img src={item.src} alt={item.alt} />
        <figcaption className="lightbox__caption">
          {item.label}
          <span className="lightbox__counter">
            {index + 1} / {items.length}
          </span>
        </figcaption>
      </figure>

      {items.length > 1 && (
        <button
          type="button"
          className="lightbox__button lightbox__nav lightbox__nav--next"
          aria-label="Próxima imagem"
          onClick={(event) => {
            event.stopPropagation()
            navigate(1)
          }}
        >
          <LuChevronRight aria-hidden="true" />
        </button>
      )}
    </m.div>,
    document.body,
  )
}
