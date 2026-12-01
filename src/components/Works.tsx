import { useState } from 'react'
import type { Project, ProjectCategory } from '../data/projects'
import { filters, projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'
import { SectionBar } from './SectionBar'
import { SectionHeading } from './SectionHeading'

interface WorksProps {
  onOpen: (project: Project, slideIndex: number) => void
}

type ActiveFilter = 'all' | ProjectCategory

export function Works({ onOpen }: WorksProps) {
  const [activeFilter, setActiveFilter] = useState<ActiveFilter>('all')

  const visibleProjects =
    activeFilter === 'all'
      ? projects
      : projects.filter((project) => project.category === activeFilter)

  const activeLabel =
    filters.find((filter) => filter.id === activeFilter)?.label ?? '全部'

  return (
    <section className="works" id="work" aria-labelledby="work-title">
      <SectionBar
        index="01"
        label="Selected Work"
        note={`${String(projects.length).padStart(2, '0')} Projects`}
      />

      <div className="container section-content">
        <SectionHeading
          title="作品"
          id="work-title"
          intro="我把日常会重复遇到的问题，做成能直接用的产品。下面三个项目，从想法到上线，主要由我一个人完成。"
        />

        <div className="works-toolbar">
          <div className="filter-list" role="group" aria-label="按类别筛选作品">
            {filters.map((filter) => {
              const count =
                filter.id === 'all'
                  ? projects.length
                  : projects.filter(
                      (project) => project.category === filter.id,
                    ).length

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

          <p className="toolbar-hint">点击截图可放大</p>
        </div>

        <p className="sr-only" role="status" aria-live="polite">
          {activeFilter === 'all'
            ? `当前显示全部 ${visibleProjects.length} 个作品`
            : `当前显示「${activeLabel}」分类下的 ${visibleProjects.length} 个作品`}
        </p>

        <div className="project-list">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={onOpen}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
