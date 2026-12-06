import { Link } from 'react-router-dom'
import { avatarCollection } from '../../data/settingsData'
import { IllustratedAvatar } from '../settings/AvatarSelector'

// Status pill styling matching the warm soothing cream / sand / butter-yellow / charcoal palette
function getStatusBadgeClass(status) {
  if (status === 'Recruiting') {
    return 'bg-[#FEF3C7] text-[#161513] border border-[#EAB308]'
  }
  if (status === 'Completed') {
    return 'bg-[#161513] text-white border border-[#161513]'
  }
  return 'mm-surface-muted bg-[#EAE5DA] text-[#161513] border border-[#D6CFC0]'
}

export default function ProjectCard({ project }) {
  const creatorAvatar =
    avatarCollection.find((item) => item.id === project.creatorAvatarId) ||
    avatarCollection[0]

  return (
    <article className="mm-surface-card group flex h-full flex-col justify-between rounded-2xl border border-[#E2DCD0] bg-[#FCFBF7] p-5 transition-all duration-200 ease-out hover:-translate-y-1 hover:border-[#BDB4A2] hover:shadow-sm">
      <div>
        {/* Top row: Category and Project Status */}
        <div className="flex items-center justify-between gap-2">
          <span className="mm-surface-subtext text-xs font-bold text-[#4B4842]">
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
        <h2 className="font-display mm-surface-text mt-3 text-xl font-bold tracking-tight text-[#161513]">
          {project.title}
        </h2>
        <p className="mm-surface-subtext mt-1.5 line-clamp-3 text-sm leading-relaxed font-semibold text-[#4B4842]">
          {project.shortDescription}
        </p>

        {/* Difficulty & Collaboration Mode */}
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="mm-surface-muted rounded-lg border border-[#E2DCD0] bg-[#F3EFE6] px-2.5 py-1 text-[#161513]">
            {project.difficulty}
          </span>
          <span className="mm-surface-muted rounded-lg border border-[#E2DCD0] bg-[#F3EFE6] px-2.5 py-1 text-[#4B4842]">
            {project.collaborationType}
          </span>
        </div>

        {/* Required Technology / Skill Tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.skills.map((skill) => (
            <span
              key={skill}
              className="mm-surface-muted rounded-lg bg-[#EAE4D7] px-2.5 py-1 text-xs font-bold text-[#161513]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Creator & Team Info + View Project Action */}
      <div className="mt-5 space-y-3.5 border-t border-[#E2DCD0] pt-4">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <IllustratedAvatar avatar={creatorAvatar} size="sm" />
            <div>
              <p className="mm-surface-text text-xs font-bold text-[#161513]">
                {project.creatorName}
              </p>
              <p className="mm-surface-subtext text-[11px] font-semibold text-[#6B665D]">
                Posted {project.postedLabel}
              </p>
            </div>
          </div>

          <div className="text-right">
            <p className="mm-surface-text tabular-nums text-xs font-bold text-[#161513]">
              {project.teamMembers} members
            </p>
            <p className="mm-surface-subtext tabular-nums text-[11px] font-semibold text-[#4B4842]">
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
          className="flex w-full items-center justify-center rounded-xl border border-[#161513] bg-[#F5F2EB] px-4 py-2 text-xs font-bold text-[#161513] transition-all duration-150 group-hover:bg-[#FACC15] group-hover:text-[#161513] active:scale-[0.98]"
        >
          View Project
        </Link>
      </div>
    </article>
  )
}
