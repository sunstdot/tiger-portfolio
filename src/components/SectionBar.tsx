interface SectionBarProps {
  index: string
  label: string
  note?: string
  invert?: boolean
}

export function SectionBar({
  index,
  label,
  note,
  invert = false,
}: SectionBarProps) {
  return (
    <div className={`section-bar${invert ? ' is-invert' : ''}`}>
      <div className="container section-bar-inner">
        <p className="section-bar-label">
          <span className="section-bar-index" aria-hidden="true">
            {index}
          </span>
          {label}
        </p>
        {note ? <p className="section-bar-note">{note}</p> : null}
      </div>
    </div>
  )
}
