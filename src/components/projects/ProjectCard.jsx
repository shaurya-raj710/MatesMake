import { Link } from 'react-router-dom'
import { avatarCollection } from '../../data/settingsData'
import { IllustratedAvatar } from '../settings/AvatarSelector'

// Status pill styling matching the minimal White / Black / Grey / Soft Yellow palette
function getStatusBadgeClass(status) {
  if (status === 'Recruiting') {
    return 'bg-[#FEF9C3] text-[#0F1115] border border-[#FACC15]'
  }
  if (status === 'Completed') {
    return 'bg-[#0F1115] text-white border border-[#0F1115]'
  }
  return 'mm-surface-muted bg-[#F3F4F6] text-[#374151] border border-[#E5E7EB]'
}

export default function ProjectCard({ project }) {
  const creatorAvatar =
    avatarCollection.find((item) => item.id === project.creatorAvatarId) ||
    avatarCollection[0]

  return (
    <article className="mm-surface-card group flex h-full flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9CA3AF]">
      <div>
        {/* Top row: Category and Project Status */}
        <div className="flex items-center justify-between gap-2">
          <span className="mm-surface-subtext text-xs font-semibold text-[#4B5563]">
            {project.category}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${getStatusBadgeClass(
              project.status
            )}`}
          >
            {project.status}
          </span>
        </div>

        {/* Project Name & Short Description */}
        <h2 className="font-display mm-surface-text mt-3 text-lg font-bold tracking-tight text-[#0F1115]">
          {project.title}
        </h2>
        <p className="mm-surface-subtext mt-1.5 line-clamp-3 text-sm leading-relaxed font-medium text-[#4B5563]">
          {project.shortDescription}
        </p>

        {/* Difficulty & Collaboration Mode */}
        <div className="mt-3.5 flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span className="mm-surface-muted rounded-md border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-1 text-[#0F1115]">
            {project.difficulty}
          </span>
          <span className="mm-surface-muted rounded-md border border-[#E5E7EB] bg-[#F9FAFB] px-2.5 py-1 text-[#4B5563]">
            {project.collaborationType}
          </span>
        </div>

        {/* Required Technology / Skill Tags */}
        <div className="mt-3.5 flex flex-wrap gap-1.5">
          {project.skills.map((skill) => (
            <span
              key={skill}
              className="mm-surface-muted rounded-md bg-[#F3F4F6] px-2.5 py-1 text-xs font-semibold text-[#111827]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Creator & Team Info + View Project Action */}
      <div className="mt-5 space-y-3.5 border-t border-[#E5E7EB] pt-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <IllustratedAvatar avatar={creatorAvatar} size="sm" />
            <div>
              <p className="mm-surface-text text-xs font-bold text-[#0F1115]">
                {project.creatorName}
              </p>
              <p className="mm-surface-subtext text-[11px] font-medium text-[#6B7280]">
                Posted {project.postedLabel}
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="mm-surface-text tabular-nums text-xs font-bold text-[#0F1115]">
              {project.teamMembers} members
            </p>
            <p className="mm-surface-subtext tabular-nums text-[11px] font-semibold text-[#4B5563]">
              {project.openPositions > 0
                ? `${project.openPositions} open ${
                    project.openPositions === 1 ? 'position' : 'positions'
                  }`
                : 'Team is full'}
            </p>
          </div>
        </div>

        <Link
          to={`/app/projects/${project.id}`}
          className="flex w-full items-center justify-center rounded-lg border border-[#0F1115] bg-white px-4 py-2 text-xs font-bold text-[#0F1115] transition-colors group-hover:bg-[#FACC15] group-hover:text-[#0F1115]"
        >
          View Project
        </Link>
      </div>
    </article>
  )
}
