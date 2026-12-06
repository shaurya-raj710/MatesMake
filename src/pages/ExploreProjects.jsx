import { Link } from 'react-router-dom'
import ComingSoonCard from '../components/ComingSoonCard'
import { recommendedProjects } from '../data/projects'

export default function ExploreProjects() {
  return (
    <ComingSoonCard
      title="Explore Projects"
      description="This placeholder route will become the searchable directory of student projects. For now, you can inspect the sample recommended projects below."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        {recommendedProjects.map((project) => (
          <Link
            key={project.id}
            to={`/app/projects/${project.id}`}
            className="rounded-2xl border border-[#E4E7EC] bg-[#F7F8FA] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB]/45"
          >
            <p className="text-xs font-semibold text-[#2563EB]">
              {project.category}
            </p>
            <p className="font-display mt-1 text-base font-semibold text-[#0F1115]">
              {project.title}
            </p>
            <p className="mt-1 text-xs text-[#4B5563]">
              {project.teamMembers} members · View details
            </p>
          </Link>
        ))}
      </div>
    </ComingSoonCard>
  )
}
