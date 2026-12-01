interface SectionHeadingProps {
  title: string
  id: string
  intro?: string
}

export function SectionHeading({ title, id, intro }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <div>
        <h2 id={id}>{title}</h2>
      </div>
      {intro ? <p className="section-intro">{intro}</p> : null}
    </div>
  )
}
