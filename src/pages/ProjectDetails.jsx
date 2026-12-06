import { Link, useParams } from 'react-router-dom'
import ComingSoonCard from '../components/ComingSoonCard'
import { initialExploreProjects } from '../data/exploreProjectsData'
import { recommendedProjects } from '../data/projects'

function findProjectById(id) {
  let created = []
  try {
    const raw = window.localStorage.getItem('matesmake_created_projects_v1')
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) created = parsed
    }
  } catch {
    created = []
  }

  return (
    created.find((item) => item.id === id) ||
    initialExploreProjects.find((item) => item.id === id) ||
    recommendedProjects.find((item) => item.id === id)
  )
}

export default function ProjectDetails() {
  const { id } = useParams()
  const project = findProjectById(id)

  return (
    <ComingSoonCard
      badge="Project Preview"
      title={project ? project.title : `Project: ${id}`}
      description={
        project
          ? project.detailedDescription ||
            project.shortDescription ||
            project.description
          : 'Full project workspace details and join requests will be implemented in a future milestone.'
      }
    >
      {project && (
        <div className="mm-surface-muted rounded-2xl border border-[#E4E7EC] bg-[#F7F8FA] p-5">
          <div className="mm-surface-subtext flex flex-wrap items-center gap-3 text-xs font-semibold text-[#4B5563]">
            <span className="mm-surface-card mm-surface-text rounded-full bg-white px-3 py-1 text-[#0F1115] ring-1 ring-[#E4E7EC]">
              {project.category}
            </span>
            {project.difficulty && <span>{project.difficulty}</span>}
            {project.collaborationType && (
              <>
                <span>·</span>
                <span>{project.collaborationType}</span>
              </>
            )}
            <span>·</span>
            <span>{project.teamMembers} members</span>
            <span>·</span>
            <span className="text-[#2563EB]">{project.status}</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.skills.map((skill) => (
              <span
                key={skill}
                className="mm-surface-card mm-surface-text rounded-full bg-white px-3 py-1 text-xs font-semibold text-[#0F1115] ring-1 ring-[#E4E7EC]"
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
          Back to Explore Projects
        </Link>
      </div>
    </ComingSoonCard>
  )
}
