import { LeafSprig, SparkleDoodle } from './ProfileDecorations'

function BadgeArtwork({ index, color }) {
  if (index === 0) {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7" aria-hidden="true">
        <path
          d="M20 4L24.5 13.5L35 15L27.5 22.3L29.3 32.8L20 27.8L10.7 32.8L12.5 22.3L5 15L15.5 13.5L20 4Z"
          fill={color}
          stroke="#0F1115"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  if (index === 1) {
    return (
      <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7" aria-hidden="true">
        <circle cx="20" cy="17" r="10" fill={color} stroke="#0F1115" strokeWidth="2" />
        <path
          d="M15 25L12 36L20 32L28 36L25 25"
          fill="#FACC15"
          stroke="#0F1115"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7" aria-hidden="true">
      <path
        d="M22 4L9 22H19L17 36L31 18H21L22 4Z"
        fill="#FACC15"
        stroke="#0F1115"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function AchievementsBanner({ achievements }) {
  return (
    <section
      aria-labelledby="achievements-heading"
      className="group relative overflow-hidden rounded-3xl border border-[#DDD6FE] bg-[#EDE9FE] p-6 sm:p-8"
    >
      <LeafSprig
        leafColor="#34D399"
        className="pointer-events-none absolute -top-2 right-8 hidden h-14 w-14 rotate-12 transition-transform duration-500 group-hover:rotate-0 sm:block"
      />
      <SparkleDoodle
        fill="#FFFFFF"
        className="pointer-events-none absolute bottom-4 left-5 hidden h-6 w-6 transition-transform duration-500 group-hover:scale-110 sm:block"
      />

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="inline-block rounded-full bg-white px-3 py-0.5 text-xs font-extrabold text-[#0F1115]">
            Milestones &amp; Stickers
          </span>
          <h2
            id="achievements-heading"
            className="font-display mt-2 text-2xl font-bold tracking-tight text-[#0F1115]"
          >
            Achievements &amp; Activity
          </h2>
        </div>
        <span className="text-xs font-bold text-[#4B5563]">
          Sample community badges
        </span>
      </div>

      <div className="relative z-10 mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
        {achievements.map((item, index) => (
          <div
            key={item.id}
            className={`flex items-center gap-4 rounded-2xl border border-black/10 p-4 transition-all duration-200 hover:-translate-y-1 hover:rotate-0 ${item.badgeBg} ${item.tilt}`}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-black/10 bg-white">
              <BadgeArtwork index={index} color={item.iconColor} />
            </span>
            <div>
              <span className="inline-block rounded-full bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#0F1115] uppercase">
                {item.stickerTag}
              </span>
              <h3 className="font-display mt-1 text-base font-bold text-[#0F1115]">
                {item.title}
              </h3>
              <p className="text-xs font-medium text-[#374151]">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
