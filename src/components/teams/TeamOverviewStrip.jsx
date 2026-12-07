// Redesigned Team Overview cards with distinct soft accents and strong tabular numerals
export default function TeamOverviewStrip({ teams, invitations }) {
  const totalTeams = teams.length
  const activeProjects = teams.filter(
    (team) => team.status === 'Active' || team.status === 'Recruiting'
  ).length

  const uniqueMembers = new Set(
    teams.flatMap((team) => team.members.map((member) => member.id))
  ).size

  const pendingInvitations = invitations.length

  const metrics = [
    {
      label: 'Total Teams',
      value: totalTeams,
      detail: 'Joined & created',
      chipBg: 'bg-[#FEF3C7] text-[#92400E] border-[#FDE68A]',
      dotColor: '#EAB308',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      ),
    },
    {
      label: 'Active Projects',
      value: activeProjects,
      detail: 'Shipping & recruiting',
      chipBg: 'bg-[#D1FAE5] text-[#065F46] border-[#A7F3D0]',
      dotColor: '#059669',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
    },
    {
      label: 'Team Members',
      value: uniqueMembers,
      detail: 'Unique student mates',
      chipBg: 'bg-[#EDE9FE] text-[#5B21B6] border-[#DDD6FE]',
      dotColor: '#7C3AED',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <circle cx="12" cy="8" r="4" />
          <path d="M20 21a8 8 0 0 0-16 0" />
        </svg>
      ),
    },
    {
      label: 'Pending Invitations',
      value: pendingInvitations,
      detail: pendingInvitations > 0 ? 'Waiting for reply' : 'All caught up',
      chipBg:
        pendingInvitations > 0
          ? 'bg-[#FFEDD5] text-[#9A3412] border-[#FED7AA]'
          : 'bg-[#F5F2EB] text-[#5C5852] border-[#E2DCD0]',
      dotColor: pendingInvitations > 0 ? '#EA580C' : '#A8A29E',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <rect width="20" height="16" x="2" y="4" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      ),
    },
  ]

  return (
    <section
      aria-label="Team overview statistics"
      className="grid grid-cols-2 gap-3.5 lg:grid-cols-4"
    >
      {metrics.map((metric, index) => (
        <div
          key={metric.label}
          style={{ animationDelay: `${index * 45}ms` }}
          className="mm-surface-card teams-card teams-reveal flex min-w-0 flex-col justify-between gap-3 rounded-2xl border border-[#DED7CA] bg-[#FCFBF7] p-4 sm:p-5"
        >
          <div className="flex items-start justify-between gap-2">
            <span
              className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border ${metric.chipBg}`}
            >
              {metric.icon}
            </span>
            <span
              aria-hidden="true"
              className="mt-1 h-2 w-2 shrink-0 rounded-full"
              style={{ backgroundColor: metric.dotColor }}
            />
          </div>

          <div className="min-w-0">
            <div className="flex items-baseline justify-between gap-2">
              <span className="mm-surface-text teams-num text-[1.9rem] font-extrabold leading-none text-[#161513] sm:text-[2.15rem]">
                {String(metric.value).padStart(2, '0')}
              </span>
            </div>
            <p className="mm-surface-text mt-2 truncate text-[13px] font-bold text-[#161513] sm:text-sm">
              {metric.label}
            </p>
            <p className="mm-surface-subtext mt-0.5 truncate text-[11px] font-medium text-[#6B655D] sm:text-xs">
              {metric.detail}
            </p>
          </div>
        </div>
      ))}
    </section>
  )
}
