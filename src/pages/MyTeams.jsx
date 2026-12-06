import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CreateTeamModal from '../components/teams/CreateTeamModal'
import TeamCard from '../components/teams/TeamCard'
import TeamInvitationsPanel from '../components/teams/TeamInvitationsPanel'
import TeamOverviewStrip from '../components/teams/TeamOverviewStrip'
import { useTeams } from '../context/useTeams'
import { teamFilterTabs } from '../data/teamsData'

const emptyFilterCopy = {
  all: {
    title: 'You are not part of any teams yet',
    description:
      'Start your own student squad or explore open campus projects looking for teammates.',
  },
  Active: {
    title: 'No active teams right now',
    description:
      'Active builds you are currently working on will appear here once they get underway.',
  },
  Recruiting: {
    title: 'No teams currently recruiting',
    description:
      'None of your teams have open spots right now. Create a new team to invite collaborators.',
  },
  Completed: {
    title: 'No completed team projects yet',
    description:
      'Finished builds and shipped student collaborations will be archived right here.',
  },
}

// My Teams hub for managing teams, filtering by status, creating teams, and handling invitations
export default function MyTeams() {
  const { teams, invitations, createTeam, acceptInvitation, declineInvitation } =
    useTeams()
  const [activeTab, setActiveTab] = useState('all')
  const [isCreateOpen, setIsCreateOpen] = useState(false)
  const [feedback, setFeedback] = useState(null)

  useEffect(() => {
    if (!feedback) return
    const timer = window.setTimeout(() => {
      setFeedback(null)
    }, 4000)
    return () => window.clearTimeout(timer)
  }, [feedback])

  const tabCounts = useMemo(() => {
    return {
      all: teams.length,
      Active: teams.filter((team) => team.status === 'Active').length,
      Recruiting: teams.filter((team) => team.status === 'Recruiting').length,
      Completed: teams.filter((team) => team.status === 'Completed').length,
    }
  }, [teams])

  const filteredTeams = useMemo(() => {
    if (activeTab === 'all') return teams
    return teams.filter((team) => team.status === activeTab)
  }, [teams, activeTab])

  function handleCreateTeam(formData) {
    const created = createTeam(formData)
    setActiveTab('all')
    setFeedback({
      tone: 'success',
      message: `Team "${created.name}" created for ${created.projectName}.`,
    })
  }

  function handleAcceptInvite(inviteId) {
    const invite = invitations.find((item) => item.id === inviteId)
    acceptInvitation(inviteId)
    if (invite) {
      setFeedback({
        tone: 'success',
        message: `You joined ${invite.teamName} as ${invite.invitedRole}.`,
      })
    }
  }

  function handleDeclineInvite(inviteId) {
    const invite = invitations.find((item) => item.id === inviteId)
    declineInvitation(inviteId)
    if (invite) {
      setFeedback({
        tone: 'neutral',
        message: `Declined invitation from ${invite.teamName}.`,
      })
    }
  }

  const currentEmpty = emptyFilterCopy[activeTab] || emptyFilterCopy.all

  return (
    <div className="mx-auto max-w-[1200px] space-y-8 pb-12">
      {/* Page Header */}
      <header className="animate-enter flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mm-surface-subtext font-mono text-[11px] font-bold tracking-[0.14em] text-[#78716C] uppercase">
            MatesMake / Collaboration Hub
          </p>
          <h1 className="mm-surface-text mt-1 font-display text-3xl font-extrabold tracking-tight text-[#161513] sm:text-4xl">
            My Teams
          </h1>
          <p className="mm-surface-subtext mt-1.5 max-w-2xl text-sm font-medium leading-relaxed text-[#4B4842] sm:text-base">
            Your people, your projects, your progress. Everything you&apos;re building together, in one place.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateOpen(true)}
          className="inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[#FACC15] px-4 py-2.5 text-sm font-extrabold text-[#161513] shadow-[0_1px_2px_rgba(22,21,19,0.08)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#EAB308] sm:self-auto"
        >
          <svg
            className="h-4 w-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M12 5v14" />
            <path d="M5 12h14" />
          </svg>
          <span>Create Team</span>
        </button>
      </header>

      {/* Action Feedback Toast */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`animate-pop flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-bold ${
            feedback.tone === 'success'
              ? 'border-[#BBF7D0] bg-[#DCFCE7] text-[#166534]'
              : 'mm-surface-card mm-surface-text border-[#E2DCD0] text-[#161513]'
          }`}
        >
          <span>{feedback.message}</span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss notification"
            className="rounded-lg px-2 py-0.5 text-xs font-extrabold opacity-75 hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Compact Overview Metrics */}
      <TeamOverviewStrip teams={teams} invitations={invitations} />

      {/* Team Filter Navigation + Team Cards Grid */}
      <section aria-labelledby="teams-list-heading" className="space-y-5">
        <div className="flex flex-col justify-between gap-3 border-b border-[#E2DCD0] pb-4 sm:flex-row sm:items-center">
          <div>
            <h2
              id="teams-list-heading"
              className="mm-surface-text font-display text-xl font-extrabold tracking-tight text-[#161513]"
            >
              Your Squads
            </h2>
            <p className="mm-surface-subtext text-xs font-medium text-[#5C5852]">
              Switch between active builds, recruiting squads, and completed projects.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter teams by status"
            className="mm-surface-card inline-flex flex-wrap gap-1.5 rounded-xl border border-[#E2DCD0] p-1"
          >
            {teamFilterTabs.map((tab) => {
              const isSelected = activeTab === tab.id
              const count = tabCounts[tab.id] ?? 0
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-xs font-bold transition-all duration-150 ${
                    isSelected
                      ? 'bg-[#161513] text-white shadow-sm'
                      : 'mm-surface-subtext text-[#4B4842] hover:bg-[#EFEAE0] hover:text-[#161513]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.2 font-mono text-[11px] font-bold ${
                      isSelected
                        ? 'bg-[#FACC15] text-[#161513]'
                        : 'bg-[#EFEAE0] text-[#5C5852]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {filteredTeams.length === 0 ? (
          <div className="mm-surface-card animate-panel rounded-2xl border border-dashed border-[#D6CFC2] px-6 py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E2DCD0] bg-[#FEF3C7] text-[#161513]">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                <circle cx="9" cy="7" r="4" />
                <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h3 className="mm-surface-text mt-3 font-display text-lg font-bold text-[#161513]">
              {currentEmpty.title}
            </h3>
            <p className="mm-surface-subtext mx-auto mt-1 max-w-md text-sm text-[#4B4842]">
              {currentEmpty.description}
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
              {activeTab !== 'all' ? (
                <button
                  type="button"
                  onClick={() => setActiveTab('all')}
                  className="rounded-xl bg-[#161513] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#272521]"
                >
                  Show All Teams
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsCreateOpen(true)}
                  className="rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#161513] hover:bg-[#EAB308]"
                >
                  Create Your First Team
                </button>
              )}
              <Link
                to="/app/projects"
                className="mm-surface-muted mm-surface-text rounded-xl border border-[#D6CFC2] px-4 py-2 text-xs font-bold text-[#161513] hover:border-[#161513]"
              >
                Browse Projects
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredTeams.map((team, index) => (
              <TeamCard key={team.id} team={team} index={index} />
            ))}
          </div>
        )}
      </section>

      {/* Pending Team Invitations */}
      <TeamInvitationsPanel
        invitations={invitations}
        onAccept={handleAcceptInvite}
        onDecline={handleDeclineInvite}
      />

      {/* Create Team Modal */}
      <CreateTeamModal
        isOpen={isCreateOpen}
        onClose={() => setIsCreateOpen(false)}
        onCreate={handleCreateTeam}
      />
    </div>
  )
}
