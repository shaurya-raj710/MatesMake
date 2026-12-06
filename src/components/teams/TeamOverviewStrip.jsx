// Compact Team Overview strip displaying key workspace team metrics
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
      dotClass: 'bg-[#161513]',
      note: 'Joined & created',
    },
    {
      label: 'Active Projects',
      value: activeProjects,
      dotClass: 'bg-[#16A34A]',
      note: 'In progress or recruiting',
    },
    {
      label: 'Total Collaborators',
      value: uniqueMembers,
      dotClass: 'bg-[#FACC15]',
      note: 'Across your teams',
    },
    {
      label: 'Pending Invitations',
      value: pendingInvitations,
      dotClass: pendingInvitations > 0 ? 'bg-[#EA580C]' : 'bg-[#A8A29E]',
      note: pendingInvitations > 0 ? 'Waiting for reply' : 'All caught up',
    },
  ]

  return (
    <section
      aria-label="Team overview"
      className="mm-surface-card animate-enter rounded-2xl border border-[#E2DCD0] shadow-[0_1px_2px_rgba(22,21,19,0.04)]"
    >
      <div className="grid grid-cols-2 divide-y divide-[#E2DCD0] sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
        {metrics.map((metric, index) => (
          <div
            key={metric.label}
            className={`flex min-w-0 items-center justify-between gap-2 px-3.5 py-3 sm:gap-3 sm:px-5 sm:py-3.5 ${
              index % 2 === 1 ? 'border-l border-[#E2DCD0] lg:border-l-0' : ''
            } ${index >= 2 ? 'sm:border-t sm:border-[#E2DCD0] lg:border-t-0' : ''}`}
          >
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span
                  aria-hidden="true"
                  className={`h-2 w-2 shrink-0 rounded-full ${metric.dotClass}`}
                />
                <p className="mm-surface-subtext truncate text-[11px] font-semibold text-[#4B4842] sm:text-xs">
                  {metric.label}
                </p>
              </div>
              <p className="mt-0.5 truncate pl-3.5 text-[10px] font-medium text-[#78716C] sm:pl-4 sm:text-[11px]">
                {metric.note}
              </p>
            </div>
            <span className="mm-surface-text shrink-0 font-mono text-xl font-bold tracking-tight text-[#161513] sm:text-2xl">
              {String(metric.value).padStart(2, '0')}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
