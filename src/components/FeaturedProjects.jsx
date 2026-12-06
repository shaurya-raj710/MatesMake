import { useState } from 'react'
import { featuredProjects, projectCategories } from '../data/projects'
import Reveal from './Reveal'

export default function FeaturedProjects({ onProjectClick }) {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [hasFiltered, setHasFiltered] = useState(false)

  function handleCategoryChange(category) {
    setSelectedCategory(category)
    setHasFiltered(true)
  }

  const visibleProjects =
    selectedCategory === 'All'
      ? featuredProjects
      : featuredProjects.filter(
          (project) => project.category === selectedCategory
        )

  return (
    <section id="projects" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          {/* Section header + category filter pills */}
          <div className="flex flex-col justify-between gap-6 border-b border-[#E4E7EC] pb-8 md:flex-row md:items-end">
            <div>
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-[#4B5563] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#E62E2D]" />
                <span>Explore Projects</span>
              </div>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#0F1115] sm:text-5xl">
                Featured student projects.
              </h2>
              <p className="mt-3 max-w-xl text-base text-[#4B5563]">
                Friendly ideas from student builders—bring whatever skills you
                have or want to learn along the way.
              </p>
            </div>

            {/* Category filter buttons */}
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex flex-wrap gap-2"
            >
              {projectCategories.map((category) => {
                const isActive = selectedCategory === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => handleCategoryChange(category)}
                    aria-pressed={isActive}
                    className={`cursor-pointer rounded-full px-4 py-2 text-xs font-medium transition-all duration-200 active:scale-[0.97] sm:text-sm ${
                      isActive
                        ? 'bg-[#0F1115] text-white'
                        : 'border border-[#E4E7EC] bg-white text-[#4B5563] hover:-translate-y-0.5 hover:border-[#0F1115] hover:text-[#0F1115]'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>
        </Reveal>

        {/* Project cards grid */}
        <Reveal delayMs={80}>
          {visibleProjects.length > 0 ? (
            <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {visibleProjects.map((project, index) => (
                <div
                  key={`${selectedCategory}-${project.id}`}
                  style={
                    hasFiltered ? { animationDelay: `${index * 50}ms` } : undefined
                  }
                  className={hasFiltered ? 'animate-pop' : undefined}
                >
                  <article className="group flex h-full flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#2563EB]/50 hover:shadow-sm">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-display tabular-nums text-sm font-semibold text-[#2563EB]">
                          ({project.number})
                        </span>
                        <span className="rounded-full border border-[#E4E7EC] bg-[#F7F8FA] px-3 py-1 text-xs font-medium text-[#0F1115]">
                          {project.category}
                        </span>
                      </div>

                      <h3 className="mt-5 text-xl font-semibold tracking-tight text-[#0F1115]">
                        {project.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#4B5563]">
                        {project.description}
                      </p>

                      <div className="mt-5">
                        <p className="text-[11px] font-semibold tracking-[0.06em] text-[#6B7280] uppercase">
                          Topics &amp; Skills
                        </p>
                        <div className="mt-2 flex flex-wrap gap-1.5">
                          {project.skills.map((skill) => (
                            <span
                              key={skill}
                              className="rounded-full border border-[#E4E7EC] bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium text-[#0F1115]"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-[#E4E7EC] pt-4">
                      <div>
                        <p className="text-xs font-semibold text-[#0F1115]">
                          {project.vibe}
                        </p>
                        <p className="text-xs text-[#4B5563]">
                          {project.matesJoined}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          onProjectClick && onProjectClick(project.title)
                        }
                        aria-label={`Preview ${project.title}`}
                        className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[#E4E7EC] text-[#0F1115] transition-all duration-200 group-hover:border-[#E62E2D] group-hover:bg-[#E62E2D] group-hover:text-white active:scale-95"
                      >
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 20 20"
                          fill="none"
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        >
                          <path
                            d="M6 14L14 6M14 6H7.5M14 6V12.5"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-10 rounded-2xl border border-[#E4E7EC] bg-white p-8 text-center text-sm text-[#4B5563]">
              No projects found in this category yet.
            </p>
          )}
        </Reveal>
      </div>
    </section>
  )
}
