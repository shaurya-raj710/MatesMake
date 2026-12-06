import { useEffect, useState } from 'react'
import CreateProjectModal from '../components/projects/CreateProjectModal'
import ProjectCard from '../components/projects/ProjectCard'
import ProjectSearchAndFilters from '../components/projects/ProjectSearchAndFilters'
import { useSettings } from '../context/useSettings'
import {
  exploreSkillOptions,
  initialExploreProjects,
} from '../data/exploreProjectsData'

const CREATED_PROJECTS_KEY = 'matesmake_created_projects_v1'

const defaultFilters = {
  search: '',
  category: 'all',
  status: 'all',
  difficulty: 'all',
  collaboration: 'all',
  skill: 'all',
  availability: 'all',
  sort: 'recent',
}

const coreSkillSet = new Set(
  exploreSkillOptions
    .filter((skill) => skill !== 'Other')
    .map((skill) => skill.toLowerCase())
)

function loadCreatedProjects() {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(CREATED_PROJECTS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export default function ExploreProjects() {
  const { settings } = useSettings()
  const [createdProjects, setCreatedProjects] = useState(loadCreatedProjects)
  const [filters, setFilters] = useState(defaultFilters)
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [statusNotice, setStatusNotice] = useState('')

  useEffect(() => {
    try {
      window.localStorage.setItem(
        CREATED_PROJECTS_KEY,
        JSON.stringify(createdProjects)
      )
    } catch {
      // Ignore storage errors
    }
  }, [createdProjects])

  useEffect(() => {
    if (!statusNotice) return
    const timer = setTimeout(() => setStatusNotice(''), 4000)
    return () => clearTimeout(timer)
  }, [statusNotice])

  const allProjects = [...createdProjects, ...initialExploreProjects]

  function handleChangeFilter(key, value) {
    setFilters((prev) => ({ ...prev, [key]: value }))
  }

  function handleClearAll() {
    setFilters((prev) => ({ ...defaultFilters, sort: prev.sort }))
  }

  function handleCreateProject(formData) {
    const now = Date.now()
    const slugBase = formData.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')

    const newProject = {
      id: `${slugBase || 'project'}-${String(now).slice(-4)}`,
      title: formData.title,
      shortDescription: formData.shortDescription,
      detailedDescription: formData.detailedDescription,
      category: formData.category,
      skills: formData.skills,
      difficulty: formData.difficulty,
      status: formData.status,
      collaborationType: formData.collaborationType,
      teamMembers: 1,
      openPositions:
        formData.status === 'Completed' ? 0 : formData.requiredMembers,
      creatorName: settings.account.fullName || 'Rahul Sharma',
      creatorAvatarId: settings.identity.selectedAvatarId || 'avatar-1',
      postedLabel: 'Just now',
      createdTimestamp: now,
      updatedTimestamp: now,
      popularity: 75,
    }

    setCreatedProjects((prev) => [newProject, ...prev])
    setStatusNotice(`"${newProject.title}" was added to Explore Projects.`)
  }

  // Combine search + all 6 filters together cleanly
  const filteredProjects = allProjects
    .filter((project) => {
      const query = filters.search.trim().toLowerCase()
      if (query) {
        const matchesSearch =
          project.title.toLowerCase().includes(query) ||
          project.shortDescription.toLowerCase().includes(query) ||
          (project.detailedDescription || '').toLowerCase().includes(query) ||
          project.skills.some((skill) => skill.toLowerCase().includes(query))
        if (!matchesSearch) return false
      }

      if (filters.category !== 'all' && project.category !== filters.category) {
        return false
      }

      if (filters.status !== 'all' && project.status !== filters.status) {
        return false
      }

      if (
        filters.difficulty !== 'all' &&
        project.difficulty !== filters.difficulty
      ) {
        return false
      }

      if (
        filters.collaboration !== 'all' &&
        project.collaborationType !== filters.collaboration
      ) {
        return false
      }

      if (filters.skill !== 'all') {
        if (filters.skill === 'Other') {
          const hasOtherSkill = project.skills.some(
            (skill) => !coreSkillSet.has(skill.toLowerCase())
          )
          if (!hasOtherSkill) return false
        } else {
          const matchesSkill = project.skills.some(
            (skill) => skill.toLowerCase() === filters.skill.toLowerCase()
          )
          if (!matchesSkill) return false
        }
      }

      if (filters.availability === 'open' && project.openPositions <= 0) {
        return false
      }
      if (filters.availability === 'full' && project.openPositions > 0) {
        return false
      }

      return true
    })
    .sort((a, b) => {
      if (filters.sort === 'popular') return b.popularity - a.popularity
      if (filters.sort === 'updated') {
        return b.updatedTimestamp - a.updatedTimestamp
      }
      return b.createdTimestamp - a.createdTimestamp
    })

  return (
    <div className="space-y-6 pb-10">
      {/* Page Header */}
      <header className="animate-enter flex flex-col justify-between gap-4 border-b border-[#E2DCD0] pb-5 sm:flex-row sm:items-end">
        <div>
          <h1 className="font-display mm-surface-text text-2xl font-extrabold tracking-tight text-[#161513] sm:text-3xl">
            Explore Projects
          </h1>
          <p className="mm-surface-subtext mt-1 max-w-2xl text-sm font-semibold text-[#4B4842] sm:text-base">
            Discover interesting projects, find opportunities and connect with
            students who share your interests.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 self-start rounded-xl bg-[#FACC15] px-5 py-2.5 text-sm font-extrabold text-[#161513] ring-1 ring-[#161513]/15 transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#FDE047] active:scale-[0.98] sm:self-auto"
        >
          <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
            <path
              d="M10 4V16M4 10H16"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
          </svg>
          <span>Create Project</span>
        </button>
      </header>

      {/* Search & Filter Controls */}
      <ProjectSearchAndFilters
        filters={filters}
        onChangeFilter={handleChangeFilter}
        onClearAll={handleClearAll}
        totalCount={allProjects.length}
        filteredCount={filteredProjects.length}
      />

      {/* Responsive 3 / 2 / 1 Column Project Grid or Helpful Empty State */}
      {filteredProjects.length > 0 ? (
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <div
              key={project.id}
              style={{ animationDelay: `${Math.min(index, 8) * 35}ms` }}
              className="animate-pop"
            >
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      ) : (
        <div className="mm-surface-card animate-panel rounded-2xl border border-[#E2DCD0] bg-[#FCFBF7] p-10 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FEF3C7] text-[#161513]">
            <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" aria-hidden="true">
              <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="2" />
              <path
                d="M16 16L20 20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h2 className="font-display mm-surface-text mt-4 text-lg font-extrabold text-[#161513]">
            No matching projects found
          </h2>
          <p className="mm-surface-subtext mx-auto mt-1.5 max-w-md text-sm font-semibold text-[#4B4842]">
            Try adjusting your search keywords or clearing one of your active
            filters to see more student projects.
          </p>
          <button
            type="button"
            onClick={handleClearAll}
            className="mt-5 cursor-pointer rounded-xl bg-[#FACC15] px-5 py-2 text-sm font-extrabold text-[#161513] ring-1 ring-[#161513]/15 transition-all hover:-translate-y-0.5 hover:bg-[#FDE047]"
          >
            Clear All Filters
          </button>
        </div>
      )}

      {/* Create Project Modal */}
      <CreateProjectModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreateProject}
      />

      {/* Friendly creation confirmation banner */}
      {statusNotice && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop fixed right-4 bottom-4 left-4 z-50 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-[#0F1115] bg-[#FACC15] px-4 py-3 text-xs font-bold text-[#0F1115] shadow-lg sm:left-auto"
        >
          <span>{statusNotice}</span>
          <button
            type="button"
            onClick={() => setStatusNotice('')}
            className="shrink-0 cursor-pointer rounded-full bg-black/10 px-2.5 py-1 text-[11px] font-bold hover:bg-black/20"
          >
            Close
          </button>
        </div>
      )}
    </div>
  )
}
