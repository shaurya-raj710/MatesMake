import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import CreateTeamModal from '../components/teams/CreateTeamModal'
import TeamCard from '../components/teams/TeamCard'
import TeamInvitationsPanel from '../components/teams/TeamInvitationsPanel'
import TeamOverviewStrip from '../components/teams/TeamOverviewStrip'
import '../components/teams/myTeams.css'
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

// Redesigned My Teams workspace scoped locally without affecting global layout or styling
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
        message: `Joined ${invite.teamName} as ${invite.invitedRole}.`,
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
    <div className="teams-scope mx-auto max-w-[1200px] space-y-8 pb-12">
      {/* Redesigned Page Header with Subtle Geometric Accents */}
      <header className="teams-hero teams-reveal relative overflow-hidden rounded-2xl border border-[#DED7CA] bg-[#FCFBF7] px-5 py-6 shadow-[0_2px_12px_rgba(22,21,19,0.04)] sm:px-7 sm:py-7">
        {/* Flat decorative background accents */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-10 -right-8 hidden h-40 w-40 rounded-full bg-[#EDE9FE]/80 sm:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 right-24 hidden h-16 w-16 rounded-full bg-[#FEF3C7] sm:block"
        />

        <div className="relative flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E2DCD0] bg-[#FEF3C7] px-3 py-1 text-xs font-bold text-[#854D0E]">
              <span className="h-2 w-2 rounded-full bg-[#EAB308]" aria-hidden="true" />
              <span>Team Workspace</span>
            </div>

            <h1 className="mm-surface-text teams-display mt-3 text-3xl font-extrabold leading-tight text-[#161513] sm:text-[2.35rem]">
              My Teams
            </h1>
            <p className="mm-surface-subtext mt-1.5 text-sm font-medium leading-relaxed text-[#4B4842] sm:text-base">
              Your people, your projects, your progress. Everything you&apos;re building together, in one place.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="teams-cta-btn inline-flex shrink-0 items-center justify-center gap-2 self-start rounded-xl bg-[#FACC15] px-5 py-2.5 text-sm font-extrabold text-[#161513] sm:self-auto"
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
        </div>
      </header>

      {/* Action Feedback Toast */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`teams-reveal flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-sm font-bold shadow-sm ${
            feedback.tone === 'success'
              ? 'border-[#A7F3D0] bg-[#D1FAE5] text-[#065F46]'
              : 'mm-surface-card mm-surface-text border-[#DED7CA] bg-[#FCFBF7] text-[#161513]'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                feedback.tone === 'success' ? 'bg-[#059669]' : 'bg-[#78716C]'
              }`}
            />
            <span>{feedback.message}</span>
          </div>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Dismiss notification"
            className="rounded-lg px-2 py-0.5 text-xs font-extrabold opacity-75 transition-opacity hover:opacity-100"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Redesigned Overview Statistics */}
      <TeamOverviewStrip teams={teams} invitations={invitations} />

      {/* Team Filter Navigation + Team Cards Grid */}
      <section aria-labelledby="teams-list-heading" className="space-y-5">
        <div className="flex flex-col justify-between gap-4 border-b border-[#DED7CA] pb-4 md:flex-row md:items-end">
          <div>
            <h2
              id="teams-list-heading"
              className="mm-surface-text teams-display text-xl font-extrabold text-[#161513] sm:text-2xl"
            >
              Your Squads
            </h2>
            <p className="mm-surface-subtext mt-0.5 text-sm font-medium text-[#5C5852]">
              Switch between active builds, recruiting teams, and shipped projects.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter teams by status"
            className="mm-surface-card teams-tablist inline-flex flex-wrap items-center gap-1 rounded-2xl border border-[#DED7CA] bg-[#FCFBF7] p-1.5 shadow-[0_1px_4px_rgba(22,21,19,0.03)]"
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
                  data-active={isSelected ? 'true' : 'false'}
                  onClick={() => setActiveTab(tab.id)}
                  className={`teams-tab inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-xs font-bold transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#161513] text-white'
                      : 'mm-surface-subtext text-[#4B4842] hover:bg-[#EFEAE0] hover:text-[#161513]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`teams-num rounded-md px-1.5 py-0.5 text-[11px] font-extrabold ${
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
          <div className="mm-surface-card teams-reveal rounded-2xl border border-dashed border-[#D6CFC2] bg-[#FCFBF7] px-6 py-12 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#E2DCD0] bg-[#FEF3C7] text-[#161513]">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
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
            <h3 className="mm-surface-text teams-display mt-3 text-lg font-extrabold text-[#161513]">
              {currentEmpty.title}
            </h3>
            <p className="mm-surface-subtext mx-auto mt-1 max-w-md text-sm font-medium text-[#4B4842]">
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
                  className="teams-cta-btn rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#161513]"
                >
                  Create Your First Team
                </button>
              )}
              <Link
                to="/app/projects"
                className="mm-surface-muted mm-surface-text rounded-xl border border-[#D6CFC2] bg-[#F5F2EB] px-4 py-2 text-xs font-bold text-[#161513] transition-colors hover:border-[#161513]"
              >
                Browse Projects
              </Link>
            </div>
          </div>
        ) : (
          <div
            key={activeTab}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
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
