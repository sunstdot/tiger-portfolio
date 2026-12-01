import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { Project } from '../data/projects'
import { ArrowLeft, ArrowRight, Close } from './Icons'

interface LightboxProps {
  project: Project
  initialIndex: number
  onClose: () => void
}

export function Lightbox({ project, initialIndex, onClose }: LightboxProps) {
  const [active, setActive] = useState(initialIndex)
  const dialogRef = useRef<HTMLDivElement>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const closeCallback = useRef(onClose)
  closeCallback.current = onClose

  const total = project.slides.length
  const slide = project.slides[active]

  const go = useCallback(
    (delta: number) => {
      setActive((prev) => (prev + delta + total) % total)
    },
    [total],
  )

  useEffect(() => {
    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null
    const previousOverflow = document.body.style.overflow

    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeCallback.current()
        return
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault()
        go(-1)
        return
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault()
        go(1)
        return
      }

      if (event.key !== 'Tab' || !dialogRef.current) return

      const focusable = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.offsetParent !== null)

      if (focusable.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = previousOverflow
      previouslyFocused?.focus()
    }
  }, [go])

  return createPortal(
    <div
      className="lightbox"
      role="presentation"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className="lightbox-dialog"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={`${project.title} 截图预览`}
      >
        <header className="lightbox-head">
          <div>
            <p className="lightbox-title">{project.title}</p>
            <p className="lightbox-subtitle">
              {project.categoryLabel} · {project.status}
            </p>
          </div>
          <button
            ref={closeRef}
            type="button"
            className="lightbox-close"
            onClick={onClose}
            aria-label="关闭预览"
          >
            <Close width={20} height={20} />
          </button>
        </header>

        <div className="lightbox-stage">
          <button
            type="button"
            className="lightbox-arrow lightbox-arrow--prev"
            onClick={() => go(-1)}
            aria-label="上一张截图"
          >
            <ArrowLeft width={20} height={20} />
          </button>

          <img
            key={slide.src}
            src={slide.src}
            alt={slide.alt}
            width={slide.width}
            height={slide.height}
            draggable={false}
          />

          <button
            type="button"
            className="lightbox-arrow lightbox-arrow--next"
            onClick={() => go(1)}
            aria-label="下一张截图"
          >
            <ArrowRight width={20} height={20} />
          </button>
        </div>

        <footer className="lightbox-foot">
          <p className="lightbox-caption" aria-live="polite">
            {slide.caption}
          </p>
          <p className="lightbox-count">
            {String(active + 1).padStart(2, '0')} /{' '}
            {String(total).padStart(2, '0')}
          </p>
        </footer>
      </div>
    </div>,
    document.body,
  )
}
