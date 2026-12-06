import { Link } from 'react-router-dom'
import { avatarCollection } from '../../data/settingsData'
import { IllustratedAvatar } from '../settings/AvatarSelector'

function getStatusBadge(status) {
  if (status === 'Recruiting') {
    return {
      classes: 'border-[#FDE68A] bg-[#FEF3C7] text-[#92400E]',
      dot: 'bg-[#D97706]',
    }
  }
  if (status === 'Completed') {
    return {
      classes: 'border-[#D6D3CD] bg-[#EFEAE0] text-[#4B4842]',
      dot: 'bg-[#78716C]',
    }
  }
  return {
    classes: 'border-[#BBF7D0] bg-[#DCFCE7] text-[#166534]',
    dot: 'bg-[#16A34A]',
  }
}

// Card displaying a student's team, members, progress, role, and quick link to details
export default function TeamCard({ team, index = 0 }) {
  const statusStyle = getStatusBadge(team.status)
  const visibleMembers = team.members.slice(0, 4)
  const extraCount = Math.max(0, team.members.length - 4)
  const openCount = team.openPositions.length

  const progressBarFill =
    team.status === 'Completed'
      ? 'bg-[#161513]'
      : team.status === 'Recruiting'
        ? 'bg-[#EAB308]'
        : 'bg-[#16A34A]'

  return (
    <article
      style={{ animationDelay: `${Math.min(index * 45, 180)}ms` }}
      className="mm-surface-card animate-enter group flex h-full flex-col justify-between rounded-2xl border border-[#E2DCD0] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C7BFB0] hover:shadow-[0_8px_20px_rgba(22,21,19,0.06)] sm:p-6"
    >
      <div>
        {/* Top Row: Category + Status */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="mm-surface-subtext text-xs font-semibold tracking-wide text-[#5C5852]">
            {team.category}
          </span>
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${statusStyle.classes}`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`}
            />
            {team.status}
          </span>
        </div>

        {/* Team Title & Project Name */}
        <h3 className="mm-surface-text mt-3 font-display text-xl font-extrabold tracking-tight text-[#161513]">
          {team.name}
        </h3>
        <p className="mt-0.5 text-sm font-bold text-[#4B4842]">
          Project: <span className="mm-surface-text text-[#161513]">{team.projectName}</span>
        </p>

        {/* Short Description */}
        <p className="mm-surface-subtext mt-2 line-clamp-2 text-sm leading-relaxed text-[#4B4842]">
          {team.description}
        </p>

        {/* Role & Open Positions Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="mm-surface-muted mm-surface-text inline-flex items-center rounded-lg border border-[#E2DCD0] px-2.5 py-1 text-xs font-semibold text-[#161513]">
            Role: {team.userRole}
          </span>
          <span
            className={`inline-flex items-center rounded-lg border px-2.5 py-1 font-mono text-xs font-medium ${
              openCount > 0
                ? 'border-[#FDE68A] bg-[#FEF9C3] text-[#854D0E]'
                : 'border-[#E2DCD0] bg-[#F5F2EB] text-[#5C5852]'
            }`}
          >
            {openCount > 0
              ? `${openCount} open ${openCount === 1 ? 'position' : 'positions'}`
              : team.status === 'Completed'
                ? 'Shipped'
                : 'Roster filled'}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs">
            <span className="mm-surface-subtext font-semibold text-[#5C5852]">
              Project Progress
            </span>
            <span className="mm-surface-text font-mono font-bold text-[#161513]">
              {team.progress}%
            </span>
          </div>
          <div
            aria-label={`Project progress ${team.progress} percent`}
            className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-[#EFEAE0]"
          >
            <div
              className={`h-full rounded-full transition-all duration-500 ease-out ${progressBarFill}`}
              style={{ width: `${team.progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Bottom: Member Avatars + Activity + View Team Action */}
      <div className="mt-5 border-t border-[#E2DCD0] pt-4">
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
                    className="rounded-xl ring-2 ring-[#FCFBF7] transition-transform duration-200 group-hover:translate-y-[-1px]"
                  >
                    <IllustratedAvatar avatar={avatar} size="sm" />
                  </div>
                )
              })}
              {extraCount > 0 && (
                <span className="mm-surface-muted mm-surface-text inline-flex h-9 w-9 items-center justify-center rounded-xl border border-[#E2DCD0] font-mono text-xs font-bold ring-2 ring-[#FCFBF7]">
                  +{extraCount}
                </span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              <p className="mm-surface-text truncate font-mono text-xs font-bold text-[#161513]">
                {team.members.length} {team.members.length === 1 ? 'member' : 'members'}
              </p>
              <p className="mm-surface-subtext truncate font-mono text-[11px] text-[#78716C]">
                Active {team.lastActivity}
              </p>
            </div>
          </div>

          <Link
            to={`/app/teams/${team.id}`}
            className="group/btn inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[#161513] px-3.5 py-2 text-xs font-bold text-white transition-all duration-200 hover:bg-[#FACC15] hover:text-[#161513] focus:outline-none focus:ring-2 focus:ring-[#FACC15]"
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
    </article>
  )
}
