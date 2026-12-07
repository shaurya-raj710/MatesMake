import { Link } from 'react-router-dom'
import { avatarCollection } from '../../data/settingsData'
import { IllustratedAvatar } from '../settings/AvatarSelector'
import { getTeamAccentTheme } from './teamThemes'

// Redesigned pending team invitations panel with warm studio hierarchy and smooth action feedback
export default function TeamInvitationsPanel({
  invitations,
  onAccept,
  onDecline,
}) {
  return (
    <section aria-labelledby="team-invitations-heading" className="teams-reveal space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex flex-wrap items-center gap-2.5">
            <h2
              id="team-invitations-heading"
              className="mm-surface-text teams-display text-xl font-extrabold text-[#161513] sm:text-2xl"
            >
              Team Invitations
            </h2>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 text-xs font-bold ${
                invitations.length > 0
                  ? 'border-[#FED7AA] bg-[#FFEDD5] text-[#9A3412]'
                  : 'border-[#E2DCD0] bg-[#F5F2EB] text-[#5C5852]'
              }`}
            >
              <span className="teams-num font-extrabold">{invitations.length}</span>
              <span>pending</span>
            </span>
          </div>
          <p className="mm-surface-subtext mt-1 text-sm font-medium text-[#5C5852]">
            Invitations from student founders asking you to collaborate on their build.
          </p>
        </div>
      </div>

      {invitations.length === 0 ? (
        <div className="mm-surface-card relative overflow-hidden rounded-2xl border border-dashed border-[#D6CFC2] bg-[#FCFBF7] px-6 py-9 text-center">
          <div
            aria-hidden="true"
            className="pointer-events-none mx-auto mb-3 flex w-fit items-center justify-center gap-2"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#DDD6FE]" />
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E2DCD0] bg-[#FEF3C7] text-[#161513]">
              <svg
                className="h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect width="20" height="16" x="2" y="4" rx="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
            </div>
            <span className="h-2.5 w-2.5 rounded-full bg-[#A7F3D0]" />
          </div>

          <h3 className="mm-surface-text teams-display text-base font-extrabold text-[#161513]">
            No pending team invitations
          </h3>
          <p className="mm-surface-subtext mx-auto mt-1 max-w-md text-sm font-medium text-[#5C5852]">
            You&apos;ve replied to all current invites. Browse open student projects if you&apos;d like to join a new squad.
          </p>
          <Link
            to="/app/projects"
            className="teams-cta-btn mt-4 inline-flex items-center gap-1.5 rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#161513]"
          >
            <span>Explore Projects</span>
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
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {invitations.map((invite, index) => {
            const avatar =
              avatarCollection.find((item) => item.id === invite.inviterAvatarId) ||
              avatarCollection[0]
            const accent = getTeamAccentTheme(invite.category)

            return (
              <article
                key={invite.id}
                style={{ animationDelay: `${index * 55}ms` }}
                className="mm-surface-card teams-card teams-reveal relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl border border-[#DED7CA] bg-[#FCFBF7] p-5"
              >
                {/* Left Accent Strip */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 left-0 w-1.5"
                  style={{ backgroundColor: accent.topBar }}
                />

                <div className="pl-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-bold ${accent.badge}`}
                        >
                          {invite.category}
                        </span>
                        <span className="mm-surface-subtext text-xs font-semibold text-[#5C5852]">
                          {invite.collaborationType}
                        </span>
                      </div>
                      <h3 className="mm-surface-text teams-display mt-2 text-lg font-extrabold text-[#161513]">
                        {invite.teamName}
                      </h3>
                      <p className="text-sm font-medium text-[#5C5852]">
                        Project:{' '}
                        <span className="mm-surface-text font-bold text-[#161513]">
                          {invite.projectName}
                        </span>
                      </p>
                    </div>
                    <span className="mm-surface-muted mm-surface-subtext shrink-0 rounded-lg border border-[#E2DCD0] bg-[#F5F2EB] px-2.5 py-1 text-xs font-semibold text-[#5C5852]">
                      {invite.invitedAt}
                    </span>
                  </div>

                  <p className="mm-surface-subtext mt-2.5 text-sm font-medium leading-relaxed text-[#4B4842]">
                    {invite.description}
                  </p>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#E8E2D5] pl-2 pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2.5">
                    <IllustratedAvatar avatar={avatar} size="sm" />
                    <div className="min-w-0">
                      <p className="mm-surface-text truncate text-xs font-bold text-[#161513]">
                        Invited by {invite.invitedBy}
                      </p>
                      <p className="mm-surface-subtext truncate text-xs font-medium text-[#5C5852]">
                        Role:{' '}
                        <span className="mm-surface-text font-bold text-[#161513]">
                          {invite.invitedRole}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onDecline(invite.id)}
                      className="mm-surface-muted mm-surface-text rounded-xl border border-[#D6CFC2] bg-[#F5F2EB] px-3.5 py-2 text-xs font-bold text-[#4B4842] transition-all duration-150 hover:border-[#161513] hover:text-[#161513] active:scale-[0.98]"
                    >
                      Decline
                    </button>
                    <button
                      type="button"
                      onClick={() => onAccept(invite.id)}
                      className="teams-cta-btn rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#161513]"
                    >
                      Accept Invite
                    </button>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}
    </section>
  )
}
