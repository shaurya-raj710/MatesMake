import { Link, useParams } from 'react-router-dom'
import ComingSoonCard from '../components/ComingSoonCard'
import { recommendedProjects } from '../data/projects'

export default function ProjectDetails() {
  const { id } = useParams()
  const project = recommendedProjects.find((item) => item.id === id)

  return (
    <ComingSoonCard
      badge="Project Preview"
      title={project ? project.title : `Project: ${id}`}
      description={
        project
          ? project.description
          : 'Full project workspace details and join requests will be implemented in a future milestone.'
      }
    >
      {project && (
        <div className="rounded-2xl border border-black/8 bg-[#FAF8F4] p-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#5C5C59]">
            <span className="rounded-full bg-white px-3 py-1 text-[#111111] ring-1 ring-black/8">
              {project.category}
            </span>
            <span>{project.teamMembers} members</span>
            <span>·</span>
            <span className="text-emerald-700">{project.status}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#111111] ring-1 ring-black/8"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}

      <div className="mt-4">
        <Link
          to="/app/projects"
          className="text-sm font-medium text-[#1F3EFF] hover:underline"
        >
          Browse all sample projects
        </Link>
      </div>
    </ComingSoonCard>
  )
}
