import { DaisyFlower, SparkleDoodle } from './ProfileDecorations'

function InterestIcon({ kind }) {
  switch (kind) {
    case 'spark':
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M10 2L12.2 7.8L18 10L12.2 12.2L10 18L7.8 12.2L2 10L7.8 7.8L10 2Z"
            fill="currentColor"
          />
        </svg>
      )
    case 'code':
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M7 6L3 10L7 14M13 6L17 10L13 14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'flower':
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
          <circle cx="10" cy="5.5" r="2.2" fill="currentColor" />
          <circle cx="10" cy="14.5" r="2.2" fill="currentColor" />
          <circle cx="5.5" cy="10" r="2.2" fill="currentColor" />
          <circle cx="14.5" cy="10" r="2.2" fill="currentColor" />
          <circle cx="10" cy="10" r="2" fill="#FEF9C3" />
        </svg>
      )
    case 'blocks':
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
          <rect x="3" y="3" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="11" y="3" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
          <rect x="7" y="11" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      )
    case 'bolt':
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
          <path d="M11 2L4 11H10L9 18L16 9H10L11 2Z" fill="currentColor" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
          <path
            d="M10 3C13 5 15 8.5 14 13L10 15L6 13C5 8.5 7 5 10 3Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="10" cy="9" r="1.5" fill="currentColor" />
        </svg>
      )
  }
}

export default function SkillsAndInterests({ skillCategories, interests }) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
      {/* Left: Flat Categorized Skills Card */}
      <section
        aria-labelledby="skills-heading"
        className="mm-surface-card group relative overflow-hidden rounded-3xl border border-[#E4E7EC] bg-white p-6 sm:p-7 lg:col-span-7"
      >
        <SparkleDoodle
          fill="#FACC15"
          className="pointer-events-none absolute top-5 right-5 h-7 w-7 transition-transform duration-500 group-hover:rotate-45"
        />

        <div className="flex items-center gap-2.5">
          <span className="inline-block rounded-lg bg-[#FEF9C3] px-2.5 py-0.5 text-xs font-extrabold text-[#854D0E]">
            Toolkit
          </span>
          <h2
            id="skills-heading"
            className="font-display mm-surface-text text-2xl font-bold tracking-tight text-[#0F1115]"
          >
            Skills &amp; Superpowers
          </h2>
        </div>

        <p className="mm-surface-subtext mt-1.5 text-sm font-medium text-[#4B5563]">
          Tools and fundamentals I use to turn rough ideas into working builds.
        </p>

        <div className="mt-6 space-y-4">
          {skillCategories.map((group) => (
            <div
              key={group.id}
              className={`rounded-2xl border border-black/8 p-4 ${group.accentBg}`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`rounded-full px-3 py-0.5 text-xs font-bold ${group.badgeColor}`}
                >
                  {group.title}
                </span>
                <span className="text-xs font-bold text-[#374151]">
                  {group.items.length} {group.items.length === 1 ? 'skill' : 'skills'}
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span
                    key={skill.name}
                    className={`inline-flex items-center gap-2 rounded-xl border border-black/10 px-3.5 py-1.5 text-sm font-bold text-[#0F1115] transition-all duration-200 hover:-translate-y-0.5 ${skill.chipBg}`}
                  >
                    <span className="h-2 w-2 rounded-full bg-[#0F1115]" />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Right: Flat Playful Interests Board */}
      <section
        aria-labelledby="interests-heading"
        className="mm-surface-card group relative overflow-hidden rounded-3xl border border-[#E4E7EC] bg-white p-6 sm:p-7 lg:col-span-5"
      >
        <DaisyFlower
          petalColor="#DBEAFE"
          centerColor="#FACC15"
          className="pointer-events-none absolute top-4 right-4 h-11 w-11 transition-transform duration-500 group-hover:rotate-12"
        />

        <div className="flex items-center gap-2.5">
          <span className="inline-block rounded-lg bg-[#FEE2E2] px-2.5 py-0.5 text-xs font-extrabold text-[#E62E2D]">
            Curiosities
          </span>
          <h2
            id="interests-heading"
            className="font-display mm-surface-text text-2xl font-bold tracking-tight text-[#0F1115]"
          >
            Things I Love
          </h2>
        </div>

        <p className="mm-surface-subtext mt-1.5 text-sm font-medium text-[#4B5563]">
          Topics that keep me tinkering late into the evening.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
          {interests.map((interest) => (
            <div
              key={interest.id}
              className={`flex items-center gap-3 rounded-2xl border border-black/8 p-3.5 transition-all duration-200 hover:-translate-y-1 hover:rotate-0 ${interest.cardBg} ${interest.tilt}`}
            >
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${interest.iconBg}`}
              >
                <InterestIcon kind={interest.icon} />
              </span>
              <span className="text-sm leading-tight font-bold text-[#0F1115]">
                {interest.label}
              </span>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
