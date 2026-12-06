import StudentAvatar from '../StudentAvatar'
import { IllustratedAvatar } from '../settings/AvatarSelector'
import { useSettings } from '../../context/useSettings'
import { avatarCollection } from '../../data/settingsData'
import {
  DaisyFlower,
  LeafSprig,
  SparkleDoodle,
  SquiggleLine,
} from './ProfileDecorations'

// Calculates profile completion dynamically from filled fields
function calculateCompletion(profile) {
  const fields = [
    profile.name,
    profile.headline,
    profile.course,
    profile.semester,
    profile.college,
    profile.location,
    profile.bio,
    profile.availability,
  ]
  const filledCount = fields.filter(
    (value) => typeof value === 'string' && value.trim().length > 0
  ).length
  return Math.round((filledCount / fields.length) * 100)
}

export default function ProfileHero({ profile, onEditClick }) {
  const { settings } = useSettings()
  const activeAvatar =
    avatarCollection.find(
      (item) => item.id === settings.identity.selectedAvatarId
    ) || avatarCollection[0]
  const completionPercent = calculateCompletion(profile)
  const completedSegments = Math.max(1, Math.round((completionPercent / 100) * 5))

  return (
    <section className="animate-enter mm-surface-card group relative overflow-hidden rounded-3xl border border-[#E4E7EC] bg-white p-6 sm:p-8 lg:p-10">
      {/* Soft flat pastel shapes in corners */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 h-44 w-44 rounded-full bg-[#EFF6FF]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 left-10 h-36 w-36 rounded-full bg-[#FEF9C3]"
      />

      {/* Decorative vector flowers & botanical leaves */}
      <DaisyFlower
        petalColor="#FACC15"
        centerColor="#E62E2D"
        className="pointer-events-none absolute top-5 right-6 hidden h-11 w-11 rotate-6 transition-transform duration-500 group-hover:rotate-18 sm:block"
      />
      <LeafSprig
        leafColor="#34D399"
        className="pointer-events-none absolute right-12 bottom-5 hidden h-12 w-12 opacity-90 transition-transform duration-500 group-hover:-rotate-6 md:block"
      />

      <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left: Clean flat portrait card + sticker badge */}
        <div className="flex flex-col items-center lg:col-span-4">
          <div className="relative flex flex-col items-center rounded-3xl border border-[#E4E7EC] bg-[#FEF9C3] p-5 transition-transform duration-300 hover:-translate-y-1">
            <div className="rounded-2xl bg-white p-1.5">
              {settings.identity.profilePicture ? (
                <img
                  src={settings.identity.profilePicture}
                  alt={profile.name}
                  className="h-28 w-28 rounded-2xl object-cover sm:h-32 sm:w-32"
                />
              ) : settings.identity.selectedAvatarId !== 'avatar-1' ? (
                <IllustratedAvatar avatar={activeAvatar} size="xl" />
              ) : (
                <StudentAvatar variant="rahul" size="xl" />
              )}
            </div>

            {/* Clean flat pill label */}
            <span className="-mt-3 rounded-full bg-[#E62E2D] px-3.5 py-1 text-xs font-bold tracking-wide text-white">
              {profile.semester} · AI Builder
            </span>

            {/* Small corner flower & sparkle */}
            <DaisyFlower
              petalColor="#FFFFFF"
              centerColor="#2563EB"
              className="pointer-events-none absolute -top-4 -left-4 h-9 w-9 transition-transform duration-500 group-hover:-rotate-12"
            />
            <SparkleDoodle
              fill="#FACC15"
              className="pointer-events-none absolute -right-3 -bottom-3 h-7 w-7 transition-transform duration-500 group-hover:scale-110"
            />
          </div>

          {/* Segmented Profile Completion Indicator */}
          <div className="mm-surface-muted mt-5 w-full max-w-[240px] rounded-2xl border border-[#E4E7EC] bg-[#F7F8FA] p-3.5">
            <div className="mm-surface-text flex items-center justify-between text-xs font-bold text-[#0F1115]">
              <span>Profile Vibe</span>
              <span className="tabular-nums text-[#2563EB]">
                {completionPercent}% Complete
              </span>
            </div>
            <div className="mt-2 grid grid-cols-5 gap-1.5" aria-hidden="true">
              {[1, 2, 3, 4, 5].map((segment, index) => {
                const colors = [
                  'bg-[#2563EB]',
                  'bg-[#E62E2D]',
                  'bg-[#FACC15]',
                  'bg-[#10B981]',
                  'bg-[#8B5CF6]',
                ]
                return (
                  <span
                    key={segment}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      segment <= completedSegments
                        ? colors[index]
                        : 'bg-[#E4E7EC]'
                    }`}
                  />
                )
              })}
            </div>
          </div>
        </div>

        {/* Right: Identity, tags, personal bio, and Edit Profile button */}
        <div className="lg:col-span-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#D1FAE5] px-3 py-1 text-xs font-bold text-[#065F46]">
              <span className="h-2 w-2 rounded-full bg-[#059669]" />
              Creative Student Identity
            </span>
            <span className="rounded-full bg-[#EDE9FE] px-3 py-1 text-xs font-bold text-[#5B21B6]">
              {profile.location}
            </span>
          </div>

          <h1 className="font-display mm-surface-text mt-3.5 text-3xl font-extrabold tracking-tight text-[#0F1115] sm:text-5xl">
            {profile.name}
          </h1>
          <SquiggleLine stroke="#E62E2D" className="mt-1 h-3.5 w-32" />

          <p className="mt-3 text-base font-bold text-[#2563EB] sm:text-lg">
            {profile.headline}
          </p>

          {/* Academic & Campus Pill Tags */}
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="inline-flex items-center gap-2 rounded-xl bg-[#DBEAFE] px-3.5 py-1.5 text-xs font-bold text-[#1E40AF]">
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M10 3L2 7L10 11L18 7L10 3Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
                <path
                  d="M5 9V14C5 15.5 7.2 17 10 17C12.8 17 15 15.5 15 14V9"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
              </svg>
              {profile.course}
            </span>

            <span className="inline-flex items-center gap-2 rounded-xl bg-[#FEE2E2] px-3.5 py-1.5 text-xs font-bold text-[#B91C1C]">
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M3.5 16.5H16.5M5 16.5V7.5L10 4L15 7.5V16.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
              {profile.college}
            </span>

            <span className="inline-flex items-center gap-2 rounded-xl bg-[#FEF9C3] px-3.5 py-1.5 text-xs font-bold text-[#854D0E]">
              {profile.semester}
            </span>
          </div>

          {/* Bio block */}
          <div className="mm-surface-muted mt-5 rounded-2xl border border-[#E4E7EC] bg-[#F7F8FA] p-4 sm:p-5">
            <p className="mm-surface-subtext text-xs font-bold tracking-wider text-[#4B5563] uppercase">
              About Me
            </p>
            <p className="mm-surface-text mt-1.5 text-sm leading-relaxed font-medium text-[#1F2937] sm:text-base">
              &ldquo;{profile.bio}&rdquo;
            </p>
          </div>

          {/* Action button */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onEditClick}
              className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#2563EB] px-6 py-2.5 text-sm font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] active:scale-[0.98]"
            >
              <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
                <path
                  d="M13.5 3.5L16.5 6.5L7 16H4V13L13.5 3.5Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Edit Profile</span>
            </button>

            <span className="text-xs font-semibold text-[#6B7280]">
              Frontend preview — edits update live on this page
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
