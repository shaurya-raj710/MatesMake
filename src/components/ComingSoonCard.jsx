import { Link } from 'react-router-dom'

// Reusable placeholder card for unfinished v0.2 routes
export default function ComingSoonCard({
  badge = 'Coming in v0.3',
  title,
  description,
  children,
}) {
  return (
    <div className="animate-enter mm-surface-card rounded-3xl border border-[#E4E7EC] bg-white p-6 sm:p-10">
      <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF2F2] px-3 py-1 text-xs font-semibold text-[#E62E2D]">
        <span className="h-1.5 w-1.5 rounded-full bg-[#E62E2D]" />
        {badge}
      </span>

      <h2 className="font-display mm-surface-text mt-4 text-2xl font-semibold tracking-tight text-[#0F1115] sm:text-3xl">
        {title}
      </h2>
      <p className="mm-surface-subtext mt-2 max-w-xl text-sm leading-relaxed text-[#4B5563] sm:text-base">
        {description}
      </p>

      {children && <div className="mt-6">{children}</div>}

      <div className="mt-8">
        <Link
          to="/app/dashboard"
          className="inline-flex items-center gap-2 rounded-full bg-[#0F1115] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB]"
        >
          <span>Back to Dashboard</span>
        </Link>
      </div>
    </div>
  )
}
