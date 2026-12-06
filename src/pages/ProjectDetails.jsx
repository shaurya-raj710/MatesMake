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
        <div className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FA] p-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[#4B5563]">
            <span className="rounded-full bg-white px-3 py-1 text-[#0F1115] ring-1 ring-[#E4E7EC]">
              {project.category}
            </span>
            <span>{project.teamMembers} members</span>
            <span>·</span>
            <span className="text-[#2563EB]">{project.status}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.skills.map((skill) => (
              <span
                key={skill}
                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-[#0F1115] ring-1 ring-[#E4E7EC]"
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
          className="text-sm font-semibold text-[#2563EB] hover:underline"
        >
          Browse all sample projects
        </Link>
      </div>
    </ComingSoonCard>
  )
}
