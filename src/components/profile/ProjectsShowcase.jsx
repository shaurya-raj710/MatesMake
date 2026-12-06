import { Link } from 'react-router-dom'
import { DaisyFlower } from './ProfileDecorations'

// Custom colorful mini illustrations for each student project card
function ProjectArtwork({ kind }) {
  if (kind === 'network') {
    return (
      <svg viewBox="0 0 220 96" fill="none" className="h-24 w-full" aria-hidden="true">
        <path
          d="M52 54L110 30L168 58M52 54L110 72L168 58"
          stroke="#0F1115"
          strokeWidth="2.2"
          strokeDasharray="4 4"
        />
        <circle cx="52" cy="54" r="14" fill="#FACC15" stroke="#0F1115" strokeWidth="2.2" />
        <circle cx="110" cy="30" r="16" fill="#E62E2D" stroke="#0F1115" strokeWidth="2.2" />
        <circle cx="168" cy="58" r="14" fill="#2563EB" stroke="#0F1115" strokeWidth="2.2" />
        <circle cx="110" cy="72" r="11" fill="#34D399" stroke="#0F1115" strokeWidth="2.2" />
        <circle cx="110" cy="30" r="5" fill="#FFFFFF" />
      </svg>
    )
  }

  if (kind === 'calc') {
    return (
      <svg viewBox="0 0 220 96" fill="none" className="h-24 w-full" aria-hidden="true">
        <rect
          x="68"
          y="10"
          width="84"
          height="76"
          rx="12"
          fill="#FFFFFF"
          stroke="#0F1115"
          strokeWidth="2.2"
        />
        <rect x="78" y="20" width="64" height="18" rx="5" fill="#0F1115" />
        <circle cx="88" cy="50" r="6" fill="#2563EB" stroke="#0F1115" strokeWidth="1.6" />
        <circle cx="110" cy="50" r="6" fill="#FACC15" stroke="#0F1115" strokeWidth="1.6" />
        <circle cx="132" cy="50" r="6" fill="#E62E2D" stroke="#0F1115" strokeWidth="1.6" />
        <rect x="82" y="64" width="32" height="11" rx="5.5" fill="#DBEAFE" stroke="#0F1115" strokeWidth="1.6" />
        <circle cx="132" cy="69.5" r="6" fill="#34D399" stroke="#0F1115" strokeWidth="1.6" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 220 96" fill="none" className="h-24 w-full" aria-hidden="true">
      <rect
        x="42"
        y="12"
        width="136"
        height="72"
        rx="12"
        fill="#0F1115"
      />
      <circle cx="58" cy="24" r="4" fill="#E62E2D" />
      <circle cx="71" cy="24" r="4" fill="#FACC15" />
      <circle cx="84" cy="24" r="4" fill="#34D399" />
      <path d="M56 44L66 51L56 58" stroke="#34D399" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="76" y="48" width="62" height="6" rx="3" fill="#FFFFFF" />
      <rect x="56" y="65" width="44" height="5" rx="2.5" fill="#2563EB" />
      <rect x="108" y="65" width="38" height="5" rx="2.5" fill="#FACC15" />
    </svg>
  )
}

export default function ProjectsShowcase({ projects }) {
  return (
    <section aria-labelledby="profile-projects-heading" className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex items-center gap-3">
          <DaisyFlower
            petalColor="#E62E2D"
            centerColor="#FACC15"
            className="h-10 w-10 shrink-0"
          />
          <div>
            <h2
              id="profile-projects-heading"
              className="font-display mm-surface-text text-2xl font-bold tracking-tight text-[#0F1115] sm:text-3xl"
            >
              Projects I&apos;ve Built
            </h2>
            <p className="mm-surface-subtext text-sm font-medium text-[#4B5563]">
              Experiments, class builds, and ideas coming to life.
            </p>
          </div>
        </div>

        <Link
          to="/app/projects"
          className="rounded-full border border-[#E4E7EC] bg-white px-4 py-2 text-xs font-bold text-[#0F1115] transition-all hover:-translate-y-0.5 hover:border-[#0F1115] hover:bg-[#FEF9C3]"
        >
          Explore More Projects →
        </Link>
      </div>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {projects.map((project) => (
          <article
            key={project.id}
            className="mm-surface-card group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E4E7EC] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#CBD5E1] hover:shadow-sm"
          >
            <div>
              {/* Clean flat illustrated header banner */}
              <div className={`border-b border-[#E4E7EC] p-4 ${project.bannerBg}`}>
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#0F1115]">
                    {project.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${project.statusStyle}`}
                  >
                    {project.status}
                  </span>
                </div>
                <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                  <ProjectArtwork kind={project.illustration} />
                </div>
              </div>

              <div className="p-5">
                <h3 className="font-display mm-surface-text text-xl font-bold text-[#0F1115]">
                  {project.title}
                </h3>
                <p className="mm-surface-subtext mt-2 text-sm leading-relaxed font-medium text-[#4B5563]">
                  {project.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5 px-5 pb-5">
              {project.skills.map((skill) => (
                <span
                  key={skill}
                  className="mm-surface-muted rounded-full border border-[#E4E7EC] bg-[#F7F8FA] px-3 py-1 text-xs font-bold text-[#0F1115]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
