import { Link } from 'react-router-dom'
import { avatarCollection } from '../../data/settingsData'
import { IllustratedAvatar } from '../settings/AvatarSelector'

// Pending team invitations list with Accept / Decline actions and empty state
export default function TeamInvitationsPanel({
  invitations,
  onAccept,
  onDecline,
}) {
  return (
    <section aria-labelledby="team-invitations-heading" className="animate-enter">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2.5">
            <h2
              id="team-invitations-heading"
              className="mm-surface-text font-display text-xl font-extrabold tracking-tight text-[#161513]"
            >
              Team Invitations
            </h2>
            <span className="inline-flex items-center rounded-full border border-[#E2DCD0] bg-[#FEF3C7] px-2.5 py-0.5 font-mono text-xs font-bold text-[#92400E]">
              {invitations.length} pending
            </span>
          </div>
          <p className="mm-surface-subtext mt-0.5 text-sm text-[#4B4842]">
            Invitations from fellow students inviting you to collaborate on their build.
          </p>
        </div>
      </div>

      {invitations.length === 0 ? (
        <div className="mm-surface-card rounded-2xl border border-dashed border-[#D6CFC2] px-6 py-8 text-center">
          <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl border border-[#E2DCD0] bg-[#FEF9C3] text-[#161513]">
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
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
          </div>
          <h3 className="mm-surface-text mt-3 font-display text-base font-bold text-[#161513]">
            No pending team invitations
          </h3>
          <p className="mm-surface-subtext mx-auto mt-1 max-w-md text-sm text-[#4B4842]">
            You have responded to every team invite. Browse open student ideas if you want to join another team.
          </p>
          <Link
            to="/app/projects"
            className="mt-4 inline-flex items-center gap-1.5 rounded-xl border border-[#161513] bg-[#FACC15] px-4 py-2 text-xs font-bold text-[#161513] transition-transform duration-150 hover:-translate-y-0.5"
          >
            Explore Projects
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          {invitations.map((invite, index) => {
            const avatar =
              avatarCollection.find((item) => item.id === invite.inviterAvatarId) ||
              avatarCollection[0]

            return (
              <article
                key={invite.id}
                style={{ animationDelay: `${index * 45}ms` }}
                className="mm-surface-card animate-enter flex flex-col justify-between gap-4 rounded-2xl border border-[#E2DCD0] p-5 transition-all duration-200 hover:border-[#C7BFB0]"
              >
                <div>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <span className="mm-surface-subtext text-xs font-semibold text-[#5C5852]">
                        {invite.category} · {invite.collaborationType}
                      </span>
                      <h3 className="mm-surface-text mt-0.5 font-display text-lg font-extrabold text-[#161513]">
                        {invite.teamName}
                      </h3>
                      <p className="text-sm font-semibold text-[#4B4842]">
                        Project: <span className="mm-surface-text text-[#161513]">{invite.projectName}</span>
                      </p>
                    </div>
                    <span className="mm-surface-muted mm-surface-subtext rounded-lg border border-[#E2DCD0] px-2.5 py-1 font-mono text-[11px] font-medium text-[#5C5852]">
                      {invite.invitedAt}
                    </span>
                  </div>

                  <p className="mm-surface-subtext mt-2.5 text-sm leading-relaxed text-[#4B4842]">
                    {invite.description}
                  </p>
                </div>

                <div className="flex flex-col gap-3 border-t border-[#E2DCD0] pt-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2.5">
                    <IllustratedAvatar avatar={avatar} size="sm" />
                    <div>
                      <p className="mm-surface-text text-xs font-bold text-[#161513]">
                        Invited by {invite.invitedBy}
                      </p>
                      <p className="mm-surface-subtext text-xs font-medium text-[#5C5852]">
                        Role offered: <span className="font-semibold">{invite.invitedRole}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onDecline(invite.id)}
                      className="mm-surface-muted mm-surface-text rounded-xl border border-[#D6CFC2] px-3.5 py-2 text-xs font-bold text-[#4B4842] transition-colors hover:border-[#161513] hover:text-[#161513]"
                    >
                      Decline
                    </button>
                    <button
                      type="button"
                      onClick={() => onAccept(invite.id)}
                      className="rounded-xl bg-[#FACC15] px-4 py-2 text-xs font-extrabold text-[#161513] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#EAB308]"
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
