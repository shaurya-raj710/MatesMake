import { useState } from 'react'
import {
  exploreCategoryOptions,
  exploreCollaborationOptions,
  exploreDifficultyOptions,
  exploreSkillOptions,
  exploreSortOptions,
  exploreStatusOptions,
} from '../../data/exploreProjectsData'
import FilterDropdown from './FilterDropdown'

export default function ProjectSearchAndFilters({
  filters,
  onChangeFilter,
  onClearAll,
  totalCount,
  filteredCount,
}) {
  const [showMobileFilters, setShowMobileFilters] = useState(false)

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
      className="mm-surface-card relative z-20 rounded-2xl border border-[#E2DCD0] bg-[#FCFBF7] p-4 sm:p-5"
    >
      {/* Top row: Search input + Sort dropdown + Mobile Filters toggle */}
      <div className="flex flex-col gap-3 md:flex-row md:items-center">
        <div className="mm-surface-muted flex flex-1 items-center gap-2.5 rounded-xl border border-[#DED7C8] bg-[#F5F2EB] px-3.5 py-2.5 transition-colors focus-within:border-[#161513] focus-within:bg-[#FCFBF7]">
          <svg
            viewBox="0 0 20 20"
            fill="none"
            className="h-4 w-4 shrink-0 text-[#4B4842]"
            aria-hidden="true"
          >
            <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="2" />
            <path
              d="M13.5 13.5L17 17"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>
          <input
            type="search"
            value={filters.search}
            onChange={(e) => onChangeFilter('search', e.target.value)}
            placeholder="Search by project name, description, or skills..."
            aria-label="Search projects"
            className="w-full bg-transparent text-sm font-semibold text-[#161513] placeholder:text-[#6B665D] focus:outline-none"
          />
        </div>

        <div className="flex items-center gap-2.5">
          {/* Mobile filters expand button */}
          <button
            type="button"
            onClick={() => setShowMobileFilters(!showMobileFilters)}
            aria-expanded={showMobileFilters}
            className="mm-surface-muted mm-surface-text inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-lg border border-[#DED7C8] bg-[#F5F2EB] px-3.5 py-2 text-xs font-bold text-[#161513] transition-colors hover:border-[#B9B09E] md:hidden"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M3 5H17M5.5 10H14.5M8 15H12"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
            <span>Filters {activeChips.length > 0 ? `(${activeChips.length})` : ''}</span>
          </button>

          {/* Custom Sort dropdown */}
          <div className="flex items-center gap-2">
            <span className="mm-surface-subtext hidden text-xs font-bold text-[#4B4842] sm:inline">
              Sort:
            </span>
            <div className="w-40">
              <FilterDropdown
                id="sort-projects"
                compact
                value={filters.sort}
                options={exploreSortOptions.map((o) => ({
                  value: o.id,
                  label: o.label,
                }))}
                onChange={(val) => onChangeFilter('sort', val)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Compact 6-filter grid using custom styled FilterDropdowns */}
      <div
        className={`mt-4 grid-cols-1 gap-3 border-t border-[#E2DCD0] pt-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 ${
          showMobileFilters ? 'grid animate-panel' : 'hidden md:grid'
        }`}
      >
        <FilterDropdown
          id="filter-category"
          label="Category"
          compact
          value={filters.category}
          options={[
            { value: 'all', label: 'All Categories' },
            ...exploreCategoryOptions,
          ]}
          onChange={(val) => onChangeFilter('category', val)}
        />

        <FilterDropdown
          id="filter-status"
          label="Project Status"
          compact
          value={filters.status}
          options={[
            { value: 'all', label: 'All Statuses' },
            ...exploreStatusOptions,
          ]}
          onChange={(val) => onChangeFilter('status', val)}
        />

        <FilterDropdown
          id="filter-difficulty"
          label="Difficulty"
          compact
          value={filters.difficulty}
          options={[
            { value: 'all', label: 'All Levels' },
            ...exploreDifficultyOptions,
          ]}
          onChange={(val) => onChangeFilter('difficulty', val)}
        />

        <FilterDropdown
          id="filter-collaboration"
          label="Collaboration"
          compact
          value={filters.collaboration}
          options={[
            { value: 'all', label: 'All Modes' },
            ...exploreCollaborationOptions,
          ]}
          onChange={(val) => onChangeFilter('collaboration', val)}
        />

        <FilterDropdown
          id="filter-skill"
          label="Required Skill"
          compact
          value={filters.skill}
          options={[
            { value: 'all', label: 'All Skills' },
            ...exploreSkillOptions,
          ]}
          onChange={(val) => onChangeFilter('skill', val)}
        />

        <FilterDropdown
          id="filter-availability"
          label="Availability"
          compact
          value={filters.availability}
          options={[
            { value: 'all', label: 'All Teams' },
            { value: 'open', label: 'Looking for teammates' },
            { value: 'full', label: 'Team is full' },
          ]}
          onChange={(val) => onChangeFilter('availability', val)}
        />
      </div>

      {/* Results summary + Active removable filter chips + Clear All */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DCD0] pt-3.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mm-surface-subtext tabular-nums text-xs font-bold text-[#4B4842]">
            Showing {filteredCount} of {totalCount} projects
          </span>

          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => onChangeFilter(chip.key, chip.resetValue)}
              className="animate-pop inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#EAB308] bg-[#FEF3C7] px-3 py-0.5 text-xs font-bold text-[#161513] transition-colors hover:bg-[#FDE68A]"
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
            className="mm-surface-text cursor-pointer text-xs font-bold text-[#161513] underline decoration-[#FACC15] decoration-2 underline-offset-4 hover:opacity-80"
          >
            Clear All Filters
          </button>
        )}
      </div>
    </section>
  )
}
