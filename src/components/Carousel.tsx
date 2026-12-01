import { useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import type { Project } from '../data/projects'
import { ArrowLeft, ArrowRight } from './Icons'

interface CarouselProps {
  project: Project
  onOpen: (slideIndex: number) => void
}

export function Carousel({ project, onOpen }: CarouselProps) {
  const { slides, visual, title, index, figLabel } = project
  const [active, setActive] = useState(0)
  const pointerStart = useRef<{ x: number; y: number; id: number } | null>(null)
  const swiped = useRef(false)
  const total = slides.length
  const current = slides[active]
  const frameRatio = `${slides[0].width} / ${slides[0].height}`

  function go(delta: number) {
    setActive((prev) => (prev + delta + total) % total)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      go(-1)
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      go(1)
    }
  }

  function handlePointerDown(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary) return
    if (event.pointerType === 'mouse' && event.button !== 0) return
    pointerStart.current = {
      x: event.clientX,
      y: event.clientY,
      id: event.pointerId,
    }
    swiped.current = false
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function handlePointerUp(event: PointerEvent<HTMLDivElement>) {
    const start = pointerStart.current
    if (!start || start.id !== event.pointerId) return
    pointerStart.current = null

    const dx = event.clientX - start.x
    const dy = event.clientY - start.y

    // 任何明显的拖动都先抑制随后的 click，避免滑动后误开灯箱。
    if (Math.abs(dx) > 10 || Math.abs(dy) > 10) {
      swiped.current = true
    }

    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      go(dx < 0 ? 1 : -1)
    }
  }

  function handleOpen() {
    if (swiped.current) {
      swiped.current = false
      return
    }
    onOpen(active)
  }

  return (
    <figure
      className="carousel"
      role="region"
      aria-roledescription="轮播"
      aria-label={`${title} 产品截图`}
      tabIndex={0}
      onKeyDown={handleKeyDown}
    >
      <div
        className={`carousel-stage carousel-stage--${visual}`}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          pointerStart.current = null
        }}
        onClick={handleOpen}
      >
        <div className="stage-meta" aria-hidden="true">
          <span>FIG. {index}</span>
          <span>{figLabel}</span>
        </div>

        <span className="stage-ghost" aria-hidden="true">
          {index}
        </span>

        <button
          type="button"
          className="device-button"
          aria-label={`查看 ${title} 大图，第 ${active + 1} 张：${current.caption}`}
        >
          <span className={`device device--${visual}`}>
            {visual !== 'phone' ? (
              <span className="device-bar" aria-hidden="true">
                <span className="device-dots">
                  <span />
                  <span />
                  <span />
                </span>
                <span className="device-label">{title}</span>
                <span className="device-bar-space" />
              </span>
            ) : null}

            <span
              className="device-screen"
              style={{ aspectRatio: frameRatio }}
            >
              {slides.map((slide, slideIndex) => (
                <img
                  key={slide.src}
                  className={slideIndex === active ? 'is-active' : ''}
                  src={slide.src}
                  alt={slideIndex === active ? slide.alt : ''}
                  width={slide.width}
                  height={slide.height}
                  loading={slideIndex === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                />
              ))}
            </span>
          </span>
        </button>
      </div>

      <figcaption className="carousel-footer">
        <p className="carousel-caption">
          <span className="carousel-count" aria-hidden="true">
            {String(active + 1).padStart(2, '0')} /{' '}
            {String(total).padStart(2, '0')}
          </span>
          <span className="carousel-caption-text" aria-live="polite">
            {current.caption}
          </span>
        </p>

        <div className="carousel-controls">
          <div className="carousel-tabs" role="group" aria-label="选择截图">
            {slides.map((slide, slideIndex) => (
              <button
                key={slide.src}
                type="button"
                className={slideIndex === active ? 'is-active' : ''}
                onClick={() => setActive(slideIndex)}
                aria-label={`第 ${slideIndex + 1} 张：${slide.caption}`}
                aria-pressed={slideIndex === active}
              >
                {String(slideIndex + 1).padStart(2, '0')}
              </button>
            ))}
          </div>

          <button
            type="button"
            className="round-button"
            onClick={() => go(-1)}
            aria-label="上一张截图"
          >
            <ArrowLeft width={16} height={16} />
          </button>
          <button
            type="button"
            className="round-button"
            onClick={() => go(1)}
            aria-label="下一张截图"
          >
            <ArrowRight width={16} height={16} />
          </button>
        </div>
      </figcaption>
    </figure>
  )
}
