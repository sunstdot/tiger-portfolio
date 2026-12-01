import { useState } from 'react'
import type { NoteEntry, NoteKind } from '../data/notes'
import { noteFilters, notes } from '../data/notes'
import { SectionBar } from './SectionBar'
import { SectionHeading } from './SectionHeading'

type ActiveFilter = 'all' | NoteKind

export function Notes() {
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>('all')

  const visibleNotes =
    activeFilter === 'all'
      ? notes
      : notes.filter((note) => note.kind === activeFilter)

  const activeLabel =
    noteFilters.find((filter) => filter.id === activeFilter)?.label ?? '全部'

  return (
    <section className="notes" id="notes" aria-labelledby="notes-title">
      <SectionBar index="02" label="Notes" note="AI Learning / Blog" />

      <div className="container section-content">
        <SectionHeading
          title="笔记"
          id="notes-title"
          intro="AI 学习笔记和博客文章会按时间排在这条列表里。现在先放两个准备写的话题。"
        />

        <div className="notes-toolbar">
          <div className="filter-list" role="group" aria-label="按类别筛选笔记">
            {noteFilters.map((filter) => {
              const count =
                filter.id === 'all'
                  ? notes.length
                  : notes.filter((note) => note.kind === filter.id).length

              return (
                <button
                  key={filter.id}
                  type="button"
                  className={
                    filter.id === activeFilter
                      ? 'filter-button is-active'
                      : 'filter-button'
                  }
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={filter.id === activeFilter}
                >
                  {filter.label}
                  <span className="filter-count">
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>

          <p className="toolbar-hint">持续更新</p>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {activeFilter === 'all'
            ? `当前显示全部 ${visibleNotes.length} 篇笔记`
            : `当前显示「${activeLabel}」分类下的 ${visibleNotes.length} 篇笔记`}
        </p>

        <div className="note-list">
          {visibleNotes.length === 0 ? (
            <p className="notes-empty">这个分类还没有笔记。</p>
          ) : null}

          {visibleNotes.map((note) => (
            <NoteRow
              key={note.id}
              note={note}
              number={String(notes.indexOf(note) + 1).padStart(2, '0')}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function NoteRow({ note, number }: { note: NoteEntry; number: string }) {
  return (
    <article className="note-row">
      <span className="note-number" aria-hidden="true">
        {number}
      </span>

      <div className="note-meta">
        <span className="note-kind">{note.kindLabel}</span>
        <span
          className={`note-status${note.status === 'published' ? ' is-live' : ''}`}
        >
          <span className="status-dot" aria-hidden="true" />
          {note.statusLabel}
        </span>
        {note.date ? <span className="note-date">{note.date}</span> : null}
      </div>

      <div className="note-main">
        <h3>
          {note.href ? (
            <a
              href={note.href}
              target="_blank"
              rel="noreferrer noopener"
            >
              {note.title}
            </a>
          ) : (
            note.title
          )}
        </h3>
        <p>{note.summary}</p>
      </div>
    </article>
  )
}
