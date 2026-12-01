import type { Project } from '../data/projects'
import { Carousel } from './Carousel'
import { ArrowUpRight } from './Icons'

interface ProjectCardProps {
  project: Project
  onOpen: (project: Project, slideIndex: number) => void
}

export function ProjectCard({ project, onOpen }: ProjectCardProps) {
  const isLive = project.status.includes('在线')

  return (
    <article
      className="project"
      id={project.id}
      aria-labelledby={`${project.id}-title`}
    >
      <header className="project-head">
        <div className="project-heading-meta">
          <span className="project-index">{project.index}</span>
          <span className="project-category">{project.categoryLabel}</span>
          <span className="project-divider" aria-hidden="true" />
          <span className={`project-status${isLive ? ' is-live' : ''}`}>
            <span className="status-dot" aria-hidden="true" />
            {project.status}
          </span>
        </div>
      </header>

      <div className="project-body">
        <Carousel
          project={project}
          onOpen={(slideIndex) => onOpen(project, slideIndex)}
        />

        <div className="project-copy">
          <h3 id={`${project.id}-title`}>{project.title}</h3>
          <p className="project-lead">{project.lead}</p>
          <p className="project-description">{project.description}</p>

          <ul className="feature-list">
            {project.features.map((feature) => (
              <li key={feature}>
                <span className="feature-mark" aria-hidden="true" />
                {feature}
              </li>
            ))}
          </ul>

          {project.note ? <p className="project-note">{project.note}</p> : null}

          <div className="project-actions">
            {project.links.map((link) => (
              <a
                key={link.href}
                className="project-link"
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
              >
                {link.label}
                <ArrowUpRight width={14} height={14} />
              </a>
            ))}
            {project.pending ? (
              <span className="project-pending">
                <span className="status-dot" aria-hidden="true" />
                {project.pending}
              </span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  )
}
