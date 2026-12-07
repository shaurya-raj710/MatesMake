import { Link, useParams } from 'react-router-dom'
import { IllustratedAvatar } from '../components/settings/AvatarSelector'
import { getTeamAccentTheme } from '../components/teams/teamThemes'
import '../components/teams/myTeams.css'
import { useTeams } from '../context/useTeams'
import { avatarCollection } from '../data/settingsData'

function getStatusStyles(status) {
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

// Redesigned Team Details view carrying the squad's studio identity, bold metrics, and clear milestones
export default function TeamDetails() {
  const { id } = useParams()
  const { teams } = useTeams()

  const team = teams.find((item) => item.id === id)

  if (!team) {
    return (
      <div className="teams-scope mx-auto max-w-[900px] py-12">
        <div className="mm-surface-card teams-card teams-reveal rounded-2xl border border-[#DED7CA] bg-[#FCFBF7] p-8 text-center">
          <h1 className="mm-surface-text teams-display text-2xl font-extrabold text-[#161513]">
            Team not found
          </h1>
          <p className="mm-surface-subtext mt-2 text-sm font-medium text-[#4B4842]">
            This team may have been removed or the link might be outdated.
          </p>
          <Link
            to="/app/teams"
            className="teams-cta-btn mt-5 inline-flex items-center gap-2 rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#161513]"
          >
            ← Back to My Teams
          </Link>
        </div>
      </div>
    )
  }

  const accent = getTeamAccentTheme(team)
  const statusStyle = getStatusStyles(team.status)
  const completedCount = team.milestones.completed.length
  const currentCount = team.milestones.current.length
  const upcomingCount = team.milestones.upcoming.length

  return (
    <div className="teams-scope mx-auto max-w-[1200px] space-y-7 pb-12">
      {/* Breadcrumb Back Navigation */}
      <div className="teams-reveal">
        <Link
          to="/app/teams"
          className="mm-surface-card mm-surface-text inline-flex items-center gap-2 rounded-xl border border-[#DED7CA] bg-[#FCFBF7] px-3.5 py-2 text-xs font-bold text-[#161513] shadow-[0_1px_2px_rgba(22,21,19,0.04)] transition-all duration-150 hover:-translate-x-0.5 hover:border-[#161513]"
        >
          <svg
            className="h-3.5 w-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m15 18-6-6 6-6" />
          </svg>
          <span>Back to My Teams</span>
        </Link>
      </div>

      {/* A. Team Introduction Card */}
      <section className="mm-surface-card teams-card teams-reveal overflow-hidden rounded-2xl border border-[#DED7CA] bg-[#FCFBF7]">
        <div
          aria-hidden="true"
          className="h-2 w-full"
          style={{ backgroundColor: accent.topBar }}
        />

        <div
          className={`teams-card-band border-b ${accent.bandBorder} ${accent.bandBg} p-6 sm:p-7`}
        >
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-start">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-bold ${accent.badge}`}
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: accent.dot }}
                  />
                  {team.category}
                </span>
                <span className="mm-surface-card mm-surface-subtext rounded-lg border border-[#E2DCD0] bg-[#FCFBF7] px-2.5 py-1 text-xs font-semibold text-[#4B4842]">
                  {team.collaborationType}
                </span>
                {team.visibility && (
                  <span className="mm-surface-card mm-surface-subtext rounded-lg border border-[#E2DCD0] bg-[#FCFBF7] px-2.5 py-1 text-xs font-semibold text-[#5C5852]">
                    {team.visibility}
                  </span>
                )}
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

              <h1 className="mm-surface-text teams-display mt-3.5 text-3xl font-extrabold leading-tight text-[#161513] sm:text-4xl">
                {team.name}
              </h1>
              <p className="mt-1.5 text-base font-medium text-[#5C5852]">
                Project:{' '}
                <span className="mm-surface-text font-extrabold text-[#161513]">
                  {team.projectName}
                </span>
              </p>
              <p className="mm-surface-subtext mt-3 text-sm font-medium leading-relaxed text-[#4B4842] sm:text-base">
                {team.description}
              </p>
            </div>

            <div className="mm-surface-card flex shrink-0 flex-col gap-3 rounded-2xl border border-[#DED7CA] bg-[#FCFBF7] p-4 shadow-[0_2px_8px_rgba(22,21,19,0.04)] sm:min-w-[235px]">
              <div className="flex items-center justify-between gap-3">
                <span className="mm-surface-subtext text-xs font-semibold text-[#5C5852]">
                  Your Role
                </span>
                <span className="mm-surface-text rounded-md bg-[#FEF3C7] px-2 py-0.5 text-xs font-extrabold text-[#161513]">
                  {team.userRole}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="mm-surface-subtext text-xs font-semibold text-[#5C5852]">
                  Team Size
                </span>
                <span className="mm-surface-text teams-num text-sm font-extrabold text-[#161513]">
                  {team.members.length} / {team.maxSize} students
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="mm-surface-subtext text-xs font-semibold text-[#5C5852]">
                  Created
                </span>
                <span className="mm-surface-text teams-num text-xs font-bold text-[#4B4842]">
                  {team.createdAt}
                </span>
              </div>
              <div className="flex items-center justify-between gap-3">
                <span className="mm-surface-subtext text-xs font-semibold text-[#5C5852]">
                  Last Active
                </span>
                <span className="mm-surface-text text-xs font-bold text-[#4B4842]">
                  {team.lastActivity}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Left Column: Members + Project Progress */}
        <div className="space-y-6 lg:col-span-8">
          {/* B. Team Members */}
          <section
            aria-labelledby="team-members-heading"
            className="mm-surface-card teams-card teams-reveal rounded-2xl border border-[#DED7CA] bg-[#FCFBF7] p-6"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2
                  id="team-members-heading"
                  className="mm-surface-text teams-display text-xl font-extrabold text-[#161513]"
                >
                  Team Members
                </h2>
                <p className="mm-surface-subtext text-xs font-medium text-[#5C5852]">
                  Students actively collaborating in {team.name}.
                </p>
              </div>
              <span className="mm-surface-muted mm-surface-text teams-num rounded-xl border border-[#E2DCD0] bg-[#F5F2EB] px-3 py-1 text-xs font-extrabold text-[#161513]">
                {team.members.length} members
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              {team.members.map((member) => {
                const avatar =
                  avatarCollection.find((item) => item.id === member.avatarId) ||
                  avatarCollection[0]
                return (
                  <div
                    key={member.id}
                    className="mm-surface-muted flex flex-col justify-between gap-3 rounded-xl border border-[#E2DCD0] bg-[#F5F2EB]/70 p-4 transition-all duration-150 hover:border-[#C7BFB0] hover:bg-[#F5F2EB]"
                  >
                    <div className="flex items-start gap-3">
                      <div className={`shrink-0 rounded-2xl ring-2 ${accent.avatarHalo}`}>
                        <IllustratedAvatar avatar={avatar} size="sm" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <h3 className="mm-surface-text teams-display truncate text-sm font-extrabold text-[#161513]">
                            {member.name}
                          </h3>
                          {member.isCurrentUser && (
                            <span className="rounded-md border border-[#161513] bg-[#FACC15] px-1.5 py-0.5 text-[10px] font-extrabold text-[#161513]">
                              You
                            </span>
                          )}
                        </div>
                        <p className="mm-surface-subtext text-xs font-semibold text-[#5C5852]">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                      <div className="flex flex-wrap gap-1.5">
                        {member.skills.map((skill) => (
                          <span
                            key={skill}
                            className="mm-surface-card mm-surface-subtext rounded-md border border-[#E2DCD0] bg-[#FCFBF7] px-2 py-0.5 text-[11px] font-semibold text-[#4B4842]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                      <Link
                        to={member.isCurrentUser ? '/app/profile' : '/app/teammates'}
                        className="mm-surface-text text-xs font-bold text-[#161513] underline decoration-[#FACC15] decoration-2 underline-offset-4 hover:opacity-80"
                      >
                        {member.isCurrentUser ? 'My Profile' : 'Profile'}
                      </Link>
                    </div>
                  </div>
                )
              })}
            </div>
          </section>

          {/* C. Project Progress & Milestones */}
          <section
            aria-labelledby="project-progress-heading"
            className="mm-surface-card teams-card teams-reveal rounded-2xl border border-[#DED7CA] bg-[#FCFBF7] p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="project-progress-heading"
                  className="mm-surface-text teams-display text-xl font-extrabold text-[#161513]"
                >
                  Project Progress
                </h2>
                <p className="mm-surface-subtext text-xs font-medium text-[#5C5852]">
                  Completed checkpoints, active sprint tasks, and upcoming milestones.
                </p>
              </div>
              <div className="flex items-baseline gap-2 rounded-xl border border-[#FDE68A] bg-[#FEF3C7] px-3.5 py-1.5">
                <span className="text-xs font-bold text-[#92400E]">Overall</span>
                <span className="teams-num text-xl font-extrabold text-[#161513]">
                  {team.progress}%
                </span>
              </div>
            </div>

            <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[#EAE4D7]">
              <div
                className="teams-progress-fill h-full rounded-full"
                style={{
                  width: `${team.progress}%`,
                  backgroundColor:
                    team.status === 'Completed' ? '#161513' : accent.progressFill,
                }}
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
              {/* Completed Milestones */}
              <div className="mm-surface-muted rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/80 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#065F46]">
                    <span className="h-2 w-2 rounded-full bg-[#059669]" />
                    Completed
                  </span>
                  <span className="teams-num text-xs font-extrabold text-[#065F46]">
                    {completedCount}
                  </span>
                </div>
                <ul className="space-y-2">
                  {team.milestones.completed.map((item) => (
                    <li
                      key={item}
                      className="mm-surface-subtext flex items-start gap-2 text-xs font-medium text-[#374151]"
                    >
                      <span className="mt-0.5 font-bold text-[#059669]" aria-hidden="true">
                        ✓
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Current Milestones */}
              <div className="mm-surface-muted rounded-xl border border-[#FDE68A] bg-[#FEFCE8]/90 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#92400E]">
                    <span className="h-2 w-2 rounded-full bg-[#EAB308]" />
                    In Progress
                  </span>
                  <span className="teams-num text-xs font-extrabold text-[#92400E]">
                    {currentCount}
                  </span>
                </div>
                {currentCount === 0 ? (
                  <p className="mm-surface-subtext text-xs font-medium text-[#78716C]">
                    All sprint milestones wrapped up.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {team.milestones.current.map((item) => (
                      <li
                        key={item}
                        className="mm-surface-text flex items-start gap-2 text-xs font-semibold text-[#161513]"
                      >
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#EAB308]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Upcoming Milestones */}
              <div className="mm-surface-muted rounded-xl border border-[#E2DCD0] bg-[#F5F2EB] p-4">
                <div className="mb-3 flex items-center justify-between">
                  <span className="mm-surface-subtext inline-flex items-center gap-1.5 text-xs font-extrabold text-[#4B4842]">
                    <span className="h-2 w-2 rounded-full bg-[#A8A29E]" />
                    Upcoming
                  </span>
                  <span className="mm-surface-subtext teams-num text-xs font-extrabold text-[#5C5852]">
                    {upcomingCount}
                  </span>
                </div>
                {upcomingCount === 0 ? (
                  <p className="mm-surface-subtext text-xs font-medium text-[#78716C]">
                    No upcoming tasks scheduled.
                  </p>
                ) : (
                  <ul className="space-y-2">
                    {team.milestones.upcoming.map((item) => (
                      <li
                        key={item}
                        className="mm-surface-subtext flex items-start gap-2 text-xs font-medium text-[#5C5852]"
                      >
                        <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full border border-[#78716C]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* Right Column: Open Positions + Team Activity */}
        <div className="space-y-6 lg:col-span-4">
          {/* D. Open Positions */}
          <section
            aria-labelledby="open-positions-heading"
            className="mm-surface-card teams-card teams-reveal rounded-2xl border border-[#DED7CA] bg-[#FCFBF7] p-6"
          >
            <div className="flex items-center justify-between gap-2">
              <h2
                id="open-positions-heading"
                className="mm-surface-text teams-display text-lg font-extrabold text-[#161513]"
              >
                Open Positions
              </h2>
              <span className="teams-num rounded-lg border border-[#FED7AA] bg-[#FFEDD5] px-2.5 py-0.5 text-xs font-extrabold text-[#9A3412]">
                {team.openPositions.length}
              </span>
            </div>

            {team.openPositions.length === 0 ? (
              <p className="mm-surface-subtext mt-3 text-sm font-medium leading-relaxed text-[#5C5852]">
                {team.status === 'Completed'
                  ? 'This project is complete and no longer recruiting new members.'
                  : 'All roles in this squad are currently filled.'}
              </p>
            ) : (
              <>
                <p className="mm-surface-subtext mt-1 text-xs font-medium text-[#5C5852]">
                  Roles your team is actively looking to fill.
                </p>
                <ul className="mt-4 space-y-2.5">
                  {team.openPositions.map((position) => (
                    <li
                      key={position}
                      className="mm-surface-muted flex items-center justify-between gap-2 rounded-xl border border-[#E2DCD0] bg-[#F5F2EB] px-3.5 py-2.5"
                    >
                      <span className="mm-surface-text text-xs font-bold text-[#161513]">
                        {position}
                      </span>
                      <span className="rounded-md border border-[#FDBA74] bg-[#FFEDD5] px-2 py-0.5 text-[11px] font-bold text-[#9A3412]">
                        Open
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/app/teammates"
                  className="mt-4 inline-flex w-full items-center justify-center rounded-xl bg-[#161513] px-4 py-2.5 text-xs font-bold text-white transition-all duration-150 hover:bg-[#FACC15] hover:text-[#161513] active:scale-[0.98]"
                >
                  Find Teammates for Open Roles
                </Link>
              </>
            )}
          </section>

          {/* E. Team Activity Feed */}
          <section
            aria-labelledby="team-activity-heading"
            className="mm-surface-card teams-card teams-reveal rounded-2xl border border-[#DED7CA] bg-[#FCFBF7] p-6"
          >
            <h2
              id="team-activity-heading"
              className="mm-surface-text teams-display text-lg font-extrabold text-[#161513]"
            >
              Team Activity
            </h2>
            <p className="mm-surface-subtext mt-0.5 text-xs font-medium text-[#5C5852]">
              Recent updates and progress notes from your squad.
            </p>

            <ol className="mt-4 space-y-4 border-l-2 border-[#E2DCD0] pl-4">
              {team.activity.map((event) => (
                <li key={event.id} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[22px] top-1.5 h-3 w-3 rounded-full border-2 border-[#FCFBF7]"
                    style={{ backgroundColor: accent.topBar }}
                  />
                  <p className="mm-surface-text text-xs font-semibold leading-relaxed text-[#161513]">
                    {event.text}
                  </p>
                  <p className="mm-surface-subtext mt-0.5 text-[11px] font-medium text-[#78716C]">
                    {event.time}
                  </p>
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </div>
  )
}
