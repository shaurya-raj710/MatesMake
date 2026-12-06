import { Link } from 'react-router-dom'

// Reusable placeholder card for unfinished v0.2 routes
export default function ComingSoonCard({
  badge = 'Coming in v0.3',
  title,
  description,
  children,
}) {
  return (
    <div className="animate-enter rounded-3xl border border-black/6 bg-white p-6 shadow-2xs sm:p-10">
      <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-3 py-1 text-xs font-semibold text-[#D9531E]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C]" />
        {badge}
      </span>

      <h2 className="font-display mt-4 text-2xl font-semibold tracking-tight text-[#111111] sm:text-3xl">
        {title}
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#5C5C59] sm:text-base">
        {description}
      </p>

      {children && <div className="mt-6">{children}</div>}

      <div className="mt-8">
        <Link
          to="/app/dashboard"
          className="inline-flex items-center gap-2 rounded-full bg-[#232321] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1F3EFF]"
        >
          <span>Back to Dashboard</span>
        </Link>
      </div>
    </div>
  )
}
