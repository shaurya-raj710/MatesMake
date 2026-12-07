import { Link } from 'react-router-dom'
import { avatarCollection } from '../../data/settingsData'
import { IllustratedAvatar } from '../settings/AvatarSelector'
import { getTeamAccentTheme } from './teamThemes'

function getStatusBadge(status) {
  if (status === 'Recruiting') {
    return {
      classes: 'border-[#FDE68A] bg-[#FEF3C7] text-[#92400E]',
      dot: 'bg-[#D97706]',
    }
  }
  if (status === 'Completed') {
    return {
      classes: 'border-[#D6CFC2] bg-[#F5F2EB] text-[#4B4842]',
      dot: 'bg-[#78716C]',
    }
  }
  return {
    classes: 'border-[#A7F3D0] bg-[#D1FAE5] text-[#065F46]',
    dot: 'bg-[#059669]',
  }
}

// Redesigned team card featuring layered identity tints, clear hierarchy, and crisp numeric stats
export default function TeamCard({ team, index = 0 }) {
  const accent = getTeamAccentTheme(team)
  const statusStyle = getStatusBadge(team.status)
  const visibleMembers = team.members.slice(0, 4)
  const extraCount = Math.max(0, team.members.length - 4)
  const openCount = team.openPositions.length

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 55, 220)}ms` }}
      className="mm-surface-card teams-card teams-reveal group flex h-full flex-col overflow-hidden rounded-2xl border border-[#DED7CA] bg-[#FCFBF7]"
    >
      {/* Subtle 3px Identity Color Top Ribbon */}
      <div
        aria-hidden="true"
        className="h-1.5 w-full shrink-0"
        style={{ backgroundColor: accent.topBar }}
      />

      {/* Subtle Tinted Header Area */}
      <div
        className={`teams-card-band border-b ${accent.bandBorder} ${accent.bandBg} px-5 py-4 sm:px-6`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-0.5 text-xs font-bold ${accent.badge}`}
            >
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: accent.dot }}
              />
              {team.category}
            </span>
            <span className="mm-surface-subtext text-xs font-semibold text-[#5C5852]">
              {team.collaborationType}
            </span>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-bold ${statusStyle.classes}`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
            />
            {team.status}
          </span>
        </div>

        {/* Team Title & Prominent Project Name */}
        <h3 className="mm-surface-text teams-display mt-3 text-[1.35rem] font-extrabold leading-snug text-[#161513]">
          {team.name}
        </h3>
        <div className="mt-1 flex items-center gap-1.5 text-sm">
          <svg
            className="h-3.5 w-3.5 shrink-0 text-[#5C5852]"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
          </svg>
          <span className="mm-surface-subtext font-medium text-[#5C5852]">Project:</span>
          <span className="mm-surface-text truncate font-bold text-[#161513]">
            {team.projectName}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col justify-between px-5 py-4 sm:px-6 sm:py-5">
        <div>
          {/* Description */}
          <p className="mm-surface-subtext line-clamp-2 text-sm font-medium leading-relaxed text-[#4B4842]">
            {team.description}
          </p>

          {/* User Role + Prominent Open Positions Pill */}
          <div className="mt-4 flex flex-wrap items-center gap-2">
            <span className="mm-surface-muted mm-surface-text inline-flex items-center rounded-lg border border-[#E2DCD0] bg-[#F5F2EB] px-2.5 py-1 text-xs font-bold text-[#161513]">
              Your role: {team.userRole}
            </span>

            {openCount > 0 ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#FDBA74] bg-[#FFEDD5] px-2.5 py-1 text-xs font-bold text-[#9A3412]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" aria-hidden="true" />
                <span className="teams-num font-extrabold">{openCount}</span>
                <span>open {openCount === 1 ? 'position' : 'positions'}</span>
              </span>
            ) : (
              <span className="mm-surface-muted mm-surface-subtext inline-flex items-center rounded-lg border border-[#E2DCD0] bg-[#F5F2EB] px-2.5 py-1 text-xs font-semibold text-[#5C5852]">
                {team.status === 'Completed' ? 'Project shipped' : 'Roster filled'}
              </span>
            )}
          </div>

          {/* Progress Indicator with Strong Tabular Percentage */}
          <div className="mt-4">
            <div className="flex items-baseline justify-between gap-2">
              <span className="mm-surface-subtext text-xs font-semibold text-[#5C5852]">
                Project progress
              </span>
              <span className="mm-surface-text teams-num text-base font-extrabold text-[#161513]">
                {team.progress}%
              </span>
            </div>
            <div
              aria-label={`Project progress ${team.progress} percent`}
              className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-[#EAE4D7]"
            >
              <div
                className="teams-progress-fill h-full rounded-full"
                style={{
                  width: `${team.progress}%`,
                  backgroundColor:
                    team.status === 'Completed' ? '#161513' : accent.progressFill,
                }}
              />
            </div>
          </div>
        </div>

        {/* Card Footer: Member Stack + Last Activity + View Team */}
        <div className="mt-5 border-t border-[#E8E2D5] pt-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 flex-1 items-center gap-2.5">
              <div className="flex shrink-0 -space-x-2 transition-all duration-200 group-hover:space-x-0.5">
                {visibleMembers.map((member) => {
                  const avatar =
                    avatarCollection.find((item) => item.id === member.avatarId) ||
                    avatarCollection[0]
                  return (
                    <div
                      key={member.id}
                      title={`${member.name} (${member.role})`}
                      className="rounded-xl ring-2 ring-[#FCFBF7] transition-transform duration-200 group-hover:-translate-y-0.5"
                    >
                      <IllustratedAvatar avatar={avatar} size="sm" />
                    </div>
                  )
                })}
                {extraCount > 0 && (
                  <span className="mm-surface-muted mm-surface-text teams-num inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#DED7CA] bg-[#F5F2EB] text-xs font-extrabold ring-2 ring-[#FCFBF7]">
                    +{extraCount}
                  </span>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <p className="mm-surface-text truncate text-xs font-bold text-[#161513]">
                  <span className="teams-num font-extrabold">{team.members.length}</span>{' '}
                  {team.members.length === 1 ? 'member' : 'members'}
                </p>
                <p className="mm-surface-subtext truncate text-[11px] font-medium text-[#6B655D]">
                  Active {team.lastActivity}
                </p>
              </div>
            </div>

            <Link
              to={`/app/teams/${team.id}`}
              className="group/btn inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#161513] px-3.5 py-2 text-xs font-bold text-white transition-all duration-150 hover:bg-[#FACC15] hover:text-[#161513] active:scale-[0.98] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
            >
              <span>View Team</span>
              <svg
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </article>
  )
}
