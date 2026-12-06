import { useState } from 'react'
import {
  exploreCategoryOptions,
  exploreCollaborationOptions,
  exploreDifficultyOptions,
  exploreSkillOptions,
  exploreSortOptions,
  exploreStatusOptions,
} from '../../data/exploreProjectsData'

export default function ProjectSearchAndFilters({
  filters,
  onChangeFilter,
  onClearAll,
  totalCount,
  filteredCount,
}) {
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  // Collect active filters for removable chips
  const activeChips = []
  if (filters.search.trim()) {
    activeChips.push({
      key: 'search',
      label: `Search: "${filters.search.trim()}"`,
      resetValue: '',
    })
  }
  if (filters.category !== 'all') {
    activeChips.push({
      key: 'category',
      label: `Category: ${filters.category}`,
      resetValue: 'all',
    })
  }
  if (filters.status !== 'all') {
    activeChips.push({
      key: 'status',
      label: `Status: ${filters.status}`,
      resetValue: 'all',
    })
  }
  if (filters.difficulty !== 'all') {
    activeChips.push({
      key: 'difficulty',
      label: `Difficulty: ${filters.difficulty}`,
      resetValue: 'all',
    })
  }
  if (filters.collaboration !== 'all') {
    activeChips.push({
      key: 'collaboration',
      label: `Mode: ${filters.collaboration}`,
      resetValue: 'all',
    })
  }
  if (filters.skill !== 'all') {
    activeChips.push({
      key: 'skill',
      label: `Skill: ${filters.skill}`,
      resetValue: 'all',
    })
  }
  if (filters.availability !== 'all') {
    activeChips.push({
      key: 'availability',
      label: `Team: ${
        filters.availability === 'open' ? 'Looking for teammates' : 'Team is full'
      }`,
      resetValue: 'all',
    })
  }

  return (
    <section
      aria-label="Search and filter projects"
      className="mm-surface-card rounded-xl border border-[#E5E7EB] bg-white p-4 sm:p-5"
    >
      {/* Top row: Search input + Sort dropdown + Mobile Filters toggle */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="mm-surface-muted flex flex-1 items-center gap-2.5 rounded-lg border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2.5 focus-within:border-[#0F1115] focus-within:bg-white">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className="h-4 w-4 shrink-0 text-[#6B7280]"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.8" />
            <path
              d="M13.5 13.5L17 17"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="search"
            value={filters.search}
            onChange={(e) => onChangeFilter('search', e.target.value)}
            placeholder="Search by project name, description, or skills..."
            aria-label="Search projects"
            className="w-full bg-transparent text-sm font-medium text-[#0F1115] placeholder:text-[#6B7280] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2.5">
          {/* Mobile filters expand button */}
          <button
            type="button"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            aria-expanded={showMobileFilters}
            className="mm-surface-card mm-surface-text inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-xs font-bold text-[#0F1115] md:hidden"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M3 5H17M5.5 10H14.5M8 15H12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span>Filters {activeChips.length > 0 ? `(${activeChips.length})` : ''}</span>
          </button>

          {/* Sort dropdown */}
          <div className="flex items-center gap-2">
            <label
              htmlFor="sort-projects"
              className="mm-surface-subtext hidden text-xs font-bold text-[#4B5563] sm:inline"
            >
              Sort:
            </label>
            <select
              id="sort-projects"
              value={filters.sort}
              onChange={(e) => onChangeFilter('sort', e.target.value)}
              className="mm-surface-card mm-surface-text cursor-pointer rounded-lg border border-[#D1D5DB] bg-white px-3 py-2.5 text-xs font-bold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
            >
              {exploreSortOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Compact 6-filter grid (always visible on md+, expandable on mobile) */}
      <div
        className={`mt-4 grid-cols-1 gap-2.5 border-t border-[#E5E7EB] pt-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 ${
          showMobileFilters ? 'grid' : 'hidden md:grid'
        }`}
      >
        {/* 1. Category */}
        <div>
          <label
            htmlFor="filter-category"
            className="mm-surface-subtext mb-1 block text-[11px] font-bold text-[#4B5563]"
          >
            Category
          </label>
          <select
            id="filter-category"
            value={filters.category}
            onChange={(e) => onChangeFilter('category', e.target.value)}
            className="mm-surface-muted mm-surface-text w-full cursor-pointer rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-2 text-xs font-semibold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
          >
            <option value="all">All Categories</option>
            {exploreCategoryOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* 2. Project Status */}
        <div>
          <label
            htmlFor="filter-status"
            className="mm-surface-subtext mb-1 block text-[11px] font-bold text-[#4B5563]"
          >
            Project Status
          </label>
          <select
            id="filter-status"
            value={filters.status}
            onChange={(e) => onChangeFilter('status', e.target.value)}
            className="mm-surface-muted mm-surface-text w-full cursor-pointer rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-2 text-xs font-semibold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
          >
            <option value="all">All Statuses</option>
            {exploreStatusOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* 3. Difficulty */}
        <div>
          <label
            htmlFor="filter-difficulty"
            className="mm-surface-subtext mb-1 block text-[11px] font-bold text-[#4B5563]"
          >
            Difficulty
          </label>
          <select
            id="filter-difficulty"
            value={filters.difficulty}
            onChange={(e) => onChangeFilter('difficulty', e.target.value)}
            className="mm-surface-muted mm-surface-text w-full cursor-pointer rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-2 text-xs font-semibold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
          >
            <option value="all">All Levels</option>
            {exploreDifficultyOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* 4. Collaboration Type */}
        <div>
          <label
            htmlFor="filter-collaboration"
            className="mm-surface-subtext mb-1 block text-[11px] font-bold text-[#4B5563]"
          >
            Collaboration
          </label>
          <select
            id="filter-collaboration"
            value={filters.collaboration}
            onChange={(e) => onChangeFilter('collaboration', e.target.value)}
            className="mm-surface-muted mm-surface-text w-full cursor-pointer rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-2 text-xs font-semibold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
          >
            <option value="all">All Modes</option>
            {exploreCollaborationOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* 5. Required Skills */}
        <div>
          <label
            htmlFor="filter-skill"
            className="mm-surface-subtext mb-1 block text-[11px] font-bold text-[#4B5563]"
          >
            Required Skill
          </label>
          <select
            id="filter-skill"
            value={filters.skill}
            onChange={(e) => onChangeFilter('skill', e.target.value)}
            className="mm-surface-muted mm-surface-text w-full cursor-pointer rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-2 text-xs font-semibold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
          >
            <option value="all">All Skills</option>
            {exploreSkillOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </div>

        {/* 6. Team Availability */}
        <div>
          <label
            htmlFor="filter-availability"
            className="mm-surface-subtext mb-1 block text-[11px] font-bold text-[#4B5563]"
          >
            Availability
          </label>
          <select
            id="filter-availability"
            value={filters.availability}
            onChange={(e) => onChangeFilter('availability', e.target.value)}
            className="mm-surface-muted mm-surface-text w-full cursor-pointer rounded-lg border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-2 text-xs font-semibold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
          >
            <option value="all">All Teams</option>
            <option value="open">Looking for teammates</option>
            <option value="full">Team is full</option>
          </select>
        </div>
      </div>

      {/* Results summary + Active removable filter chips + Clear All */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E7EB] pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mm-surface-subtext tabular-nums text-xs font-bold text-[#4B5563]">
            Showing {filteredCount} of {totalCount} projects
          </span>

          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => onChangeFilter(chip.key, chip.resetValue)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#FACC15] bg-[#FEF9C3] px-2.5 py-0.5 text-xs font-bold text-[#0F1115] transition-colors hover:bg-[#FDE047]"
            >
              <span>{chip.label}</span>
              <span aria-hidden="true">×</span>
            </button>
          ))}
        </div>

        {activeChips.length > 0 && (
          <button
            type="button"
            onClick={onClearAll}
            className="mm-surface-text cursor-pointer text-xs font-bold text-[#0F1115] underline decoration-[#FACC15] decoration-2 underline-offset-4 hover:opacity-80"
          >
            Clear All Filters
          </button>
        )}
      </div>
    </section>
  )
}
