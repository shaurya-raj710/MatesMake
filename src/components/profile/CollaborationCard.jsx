import { Link } from 'react-router-dom'
import { LeafSprig, SparkleDoodle } from './ProfileDecorations'

export default function CollaborationCard({ profile }) {
  return (
    <section
      aria-labelledby="collaboration-heading"
      className="group relative overflow-hidden rounded-3xl bg-[#0F1115] p-6 text-white sm:p-8"
    >
      {/* Subtle botanical & star accents */}
      <LeafSprig
        leafColor="#34D399"
        className="pointer-events-none absolute -right-2 bottom-2 hidden h-16 w-16 opacity-85 transition-transform duration-500 group-hover:-rotate-6 sm:block"
      />
      <SparkleDoodle
        fill="#FACC15"
        className="pointer-events-none absolute top-5 right-6 hidden h-7 w-7 transition-transform duration-500 group-hover:rotate-45 sm:block"
      />

      <div className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
        <div className="max-w-xl">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#34D399] px-3.5 py-1 text-xs font-extrabold text-[#0F1115]">
              <span className="h-2 w-2 rounded-full bg-[#0F1115] motion-safe:animate-pulse" />
              Looking for Teammates: {profile.lookingForTeammates ? 'Yes' : 'Not Right Now'}
            </span>
            <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-white">
              {profile.preferredCollaboration}
            </span>
          </div>

          <h2
            id="collaboration-heading"
            className="font-display mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Collaboration Preferences
          </h2>
          <p className="mt-1.5 text-sm font-medium text-white/80">
            How I like to team up, share ideas, and build projects with fellow students.
          </p>
        </div>

        <Link
          to="/app/teammates"
          className="self-start rounded-full bg-[#FACC15] px-5 py-2.5 text-sm font-extrabold text-[#0F1115] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FDE047] active:scale-[0.98] lg:self-center"
        >
          Find Teammates →
        </Link>
      </div>

      {/* Four clean flat preference tiles */}
      <div className="relative z-10 mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl bg-[#DBEAFE] p-4 text-[#0F1115] transition-transform duration-200 hover:-translate-y-1">
          <p className="text-[11px] font-extrabold tracking-wider text-[#1D4ED8] uppercase">
            Preferred Roles
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {profile.preferredRoles.map((role) => (
              <span
                key={role}
                className="rounded-lg border border-black/10 bg-white px-2.5 py-1 text-xs font-bold"
              >
                {role}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FEE2E2] p-4 text-[#0F1115] transition-transform duration-200 hover:-translate-y-1">
          <p className="text-[11px] font-extrabold tracking-wider text-[#E62E2D] uppercase">
            Project Types
          </p>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {profile.preferredProjectTypes.map((type) => (
              <span
                key={type}
                className="rounded-lg border border-black/10 bg-white px-2.5 py-1 text-xs font-bold"
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        <div className="rounded-2xl bg-[#FEF9C3] p-4 text-[#0F1115] transition-transform duration-200 hover:-translate-y-1">
          <p className="text-[11px] font-extrabold tracking-wider text-[#92400E] uppercase">
            Availability
          </p>
          <p className="font-display mt-2 text-base font-bold text-[#0F1115]">
            {profile.availability}
          </p>
        </div>

        <div className="rounded-2xl bg-[#D1FAE5] p-4 text-[#0F1115] transition-transform duration-200 hover:-translate-y-1">
          <p className="text-[11px] font-extrabold tracking-wider text-[#047857] uppercase">
            Collaboration Mode
          </p>
          <p className="font-display mt-2 text-base font-bold text-[#0F1115]">
            {profile.preferredCollaboration}
          </p>
        </div>
      </div>
    </section>
  )
}
