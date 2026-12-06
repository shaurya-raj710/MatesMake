import { Link } from 'react-router-dom'
import StudentAvatar from '../components/StudentAvatar'
import { recommendedProjects } from '../data/projects'
import {
  currentStudent,
  dashboardStats,
  recentActivities,
  recommendedTeammates,
} from '../data/students'

// Soft pastel theme styles and mini curve SVG paths inspired by clean health/activity dashboards
const statToneStyles = {
  peach: {
    iconBg: 'bg-[#FFE4D4]',
    iconText: 'text-[#DF561C]',
    badgeBg: 'bg-[#FFF3EC] text-[#C84915]',
    stroke: '#EE7B48',
    fill: '#FFE5D6',
    curve: 'M0 28 C18 26, 28 14, 46 18 C64 22, 76 6, 98 12 C110 15, 115 22, 120 20',
  },
  rose: {
    iconBg: 'bg-[#FBE0E4]',
    iconText: 'text-[#C94158]',
    badgeBg: 'bg-[#FDF1F3] text-[#B8374D]',
    stroke: '#DE6C7F',
    fill: '#FCE1E5',
    curve: 'M0 22 C20 12, 34 28, 52 20 C70 12, 84 24, 102 10 C110 4, 116 10, 120 14',
  },
  sky: {
    iconBg: 'bg-[#D7EFF7]',
    iconText: 'text-[#177E9F]',
    badgeBg: 'bg-[#ECF7FB] text-[#156E8B]',
    stroke: '#4DAEC9',
    fill: '#D8F1F8',
    curve: 'M0 26 C18 28, 32 18, 48 16 C64 14, 78 24, 96 14 C106 8, 114 10, 120 8',
  },
  indigo: {
    iconBg: 'bg-[#E1E6FF]',
    iconText: 'text-[#1F3EFF]',
    badgeBg: 'bg-[#EFF2FF] text-[#1F3EFF]',
    stroke: '#4F67FF',
    fill: '#E0E6FF',
    curve: 'M0 24 C18 18, 34 8, 52 14 C70 20, 82 10, 100 6 C110 4, 115 8, 120 12',
  },
}

function StatIcon({ id }) {
  switch (id) {
    case 'active-projects':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M4.5 8.5C4.5 7.4 5.4 6.5 6.5 6.5H10L11.8 8.3H17.5C18.6 8.3 19.5 9.2 19.5 10.3V17.5C19.5 18.6 18.6 19.5 17.5 19.5H6.5C5.4 19.5 4.5 18.6 4.5 17.5V8.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      )
    case 'connections':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <circle cx="9" cy="9" r="2.8" stroke="currentColor" strokeWidth="1.8" />
          <circle cx="15.5" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M4.5 18.5C5 15.8 6.8 14.3 9 14.3C11.2 14.3 13 15.8 13.5 18.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M15.5 14.6C17.4 14.9 18.9 16.2 19.3 18.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )
    case 'pending-requests':
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <circle cx="12" cy="12" r="7.5" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M12 8.2V12.2L14.8 13.8"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
          <path
            d="M12 4.5L14.2 9.2L19.3 9.9L15.6 13.4L16.5 18.5L12 16L7.5 18.5L8.4 13.4L4.7 9.9L9.8 9.2L12 4.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      )
  }
}

export default function Dashboard() {
  return (
    <div className="space-y-6 pb-8">
      {/* A. Welcome Section with custom vector collaboration illustration */}
      <section className="animate-enter overflow-hidden rounded-3xl border border-black/6 bg-white p-6 shadow-2xs sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FFF1E8] px-3 py-1 text-xs font-semibold text-[#D9531E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FF6B2C]" />
              <span>Student Workspace · v0.2</span>
            </span>

            <h2 className="font-display mt-4 text-2xl font-semibold tracking-tight text-[#111111] sm:text-4xl">
              Welcome back, Rahul!
            </h2>
            <p className="mt-2 max-w-lg text-sm leading-relaxed text-[#5C5C59] sm:text-base">
              Ready to turn your ideas into something amazing?
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/app/projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#1F3EFF] py-2.5 pr-3 pl-5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1631D9] active:scale-[0.98]"
              >
                <span>Explore Projects</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#1F3EFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <svg viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5" aria-hidden="true">
                    <path
                      d="M6 14L14 6M14 6H7.5M14 6V12.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </Link>

              <Link
                to="/app/teammates"
                className="rounded-full border border-black/12 bg-[#FAF8F4] px-5 py-2.5 text-sm font-medium text-[#111111] transition-colors hover:border-black/25 hover:bg-[#F1EEE7]"
              >
                Find Teammates
              </Link>
            </div>
          </div>

          {/* Flat pastel vector graphic representing students collaborating */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#F5F2FF] p-4 sm:p-5">
              <svg
                viewBox="0 0 360 190"
                fill="none"
                className="h-auto w-full"
                role="img"
                aria-label="Illustration of students sharing ideas and collaborating on a project"
              >
                {/* Soft pastel backdrop shapes */}
                <circle cx="85" cy="95" r="64" fill="#E6E1FF" />
                <circle cx="268" cy="86" r="56" fill="#FFE6D6" />
                <rect x="44" y="138" width="272" height="22" rx="11" fill="#FFFFFF" />

                {/* Floating idea cards */}
                <rect x="42" y="24" width="96" height="44" rx="12" fill="#FFFFFF" />
                <circle cx="62" cy="46" r="9" fill="#FF6B2C" />
                <rect x="78" y="40" width="44" height="5" rx="2.5" fill="#232321" />
                <rect x="78" y="50" width="32" height="4" rx="2" fill="#B5B2AA" />

                <rect x="220" y="20" width="102" height="44" rx="12" fill="#FFFFFF" />
                <circle cx="240" cy="42" r="9" fill="#1F3EFF" />
                <rect x="256" y="36" width="48" height="5" rx="2.5" fill="#232321" />
                <rect x="256" y="46" width="36" height="4" rx="2" fill="#B5B2AA" />

                {/* Left student character */}
                <circle cx="122" cy="84" r="17" fill="#F2C0A2" />
                <path
                  d="M105 83C105 71 113 65 122 65C131 65 139 71 139 83C134 77 127 75 120 76C114 77 109 79 105 83Z"
                  fill="#232321"
                />
                <path
                  d="M96 140C98 118 108 108 122 108C136 108 146 118 148 140H96Z"
                  fill="#6C63FF"
                />

                {/* Right student character */}
                <circle cx="236" cy="84" r="17" fill="#E6B697" />
                <path
                  d="M219 82C219 70 227 64 236 64C246 64 253 70 253 82C249 77 243 75 236 75C229 75 224 77 219 82Z"
                  fill="#2E2740"
                />
                <path
                  d="M210 140C212 118 222 108 236 108C250 108 260 118 262 140H210Z"
                  fill="#FF7A45"
                />

                {/* Shared laptop in the middle */}
                <path d="M150 138L160 105H204L194 138H150Z" fill="#232321" />
                <rect x="136" y="135" width="76" height="6" rx="3" fill="#464542" />
                <circle cx="179" cy="121" r="4" fill="#FFFFFF" fillOpacity="0.8" />

                {/* Sparkle connection dots */}
                <circle cx="179" cy="48" r="5" fill="#22B89A" />
                <path
                  d="M148 48H167M191 48H210"
                  stroke="#A8A4CE"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* B. Four Statistics Cards with pastel badges and SVG trend curves */}
      <section aria-label="Student statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((stat, index) => {
            const style = statToneStyles[stat.tone]
            return (
              <div
                key={stat.id}
                style={{ animationDelay: `${index * 60}ms` }}
                className="animate-pop flex flex-col justify-between rounded-2xl border border-black/6 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText}`}
                    >
                      <StatIcon id={stat.id} />
                    </span>
                    <p className="text-sm font-medium text-[#4A4A46]">
                      {stat.label}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="font-display tabular-nums text-3xl font-semibold tracking-tight text-[#111111]">
                      {stat.value}
                    </p>
                    <span
                      className={`mt-1.5 inline-block rounded-lg px-2 py-0.5 text-[11px] font-medium ${style.badgeBg}`}
                    >
                      {stat.note}
                    </span>
                  </div>

                  {/* Delicate sparkline curve */}
                  <svg
                    viewBox="0 0 120 34"
                    fill="none"
                    className="h-9 w-24 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      d={`${style.curve} L120 34 L0 34 Z`}
                      fill={style.fill}
                      fillOpacity="0.6"
                    />
                    <path
                      d={style.curve}
                      stroke={style.stroke}
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      {/* C. Recommended Projects */}
      <section aria-labelledby="recommended-projects-heading">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2
              id="recommended-projects-heading"
              className="font-display text-xl font-semibold tracking-tight text-[#111111] sm:text-2xl"
            >
              Recommended Projects
            </h2>
            <p className="mt-0.5 text-sm text-[#5C5C59]">
              Projects looking for enthusiastic student teammates right now.
            </p>
          </div>
          <Link
            to="/app/projects"
            className="text-sm font-medium text-[#1F3EFF] transition-colors hover:underline"
          >
            View all
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
          {recommendedProjects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col justify-between rounded-2xl border border-black/6 bg-white p-5 shadow-2xs transition-all duration-200 hover:-translate-y-1 hover:shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${project.accentBg} ${project.accentText}`}
                  >
                    {project.category}
                  </span>
                  <span className="text-xs font-medium text-[#5C5C59]">
                    {project.teamMembers} members
                  </span>
                </div>

                <h3 className="font-display mt-4 text-lg font-semibold tracking-tight text-[#111111]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5C5C59]">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-black/8 bg-[#FAF8F4] px-2.5 py-1 text-xs font-medium text-[#111111]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-black/6 pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                  {project.status}
                </span>

                <Link
                  to={`/app/projects/${project.id}`}
                  className="rounded-full bg-[#232321] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#1F3EFF]"
                >
                  View Project
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* D & E. Bottom Split: Recommended Teammates + Dark Charcoal Activity Panel */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* D. Recommended Teammates */}
        <section
          aria-labelledby="recommended-teammates-heading"
          className="lg:col-span-7"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2
                id="recommended-teammates-heading"
                className="font-display text-xl font-semibold tracking-tight text-[#111111] sm:text-2xl"
              >
                Recommended Teammates
              </h2>
              <p className="mt-0.5 text-sm text-[#5C5C59]">
                Students whose interests and skills complement yours.
              </p>
            </div>
            <Link
              to="/app/teammates"
              className="text-sm font-medium text-[#1F3EFF] transition-colors hover:underline"
            >
              Browse mates
            </Link>
          </div>

          <div className="mt-4 space-y-3.5">
            {recommendedTeammates.map((student) => (
              <div
                key={student.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-black/6 bg-white p-4 shadow-2xs transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:flex-row sm:items-center sm:p-5"
              >
                <div className="flex items-start gap-4 sm:items-center">
                  <StudentAvatar variant={student.avatarVariant} size="md" />
                  <div>
                    <h3 className="font-display text-base font-semibold text-[#111111]">
                      {student.name}
                    </h3>
                    <p className="text-xs font-medium text-[#5C5C59]">
                      {student.role}
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {student.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-[#FAF8F4] px-2.5 py-0.5 text-xs font-medium text-[#3C3B37] ring-1 ring-black/8"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <Link
                  to="/app/teammates"
                  className="self-start rounded-full border border-black/12 bg-[#FAF8F4] px-4 py-2 text-xs font-semibold text-[#111111] transition-colors hover:border-[#1F3EFF] hover:bg-[#1F3EFF] hover:text-white sm:self-center"
                >
                  View Profile
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* E. Recent Activity & Student Snapshot in soothing dark charcoal card */}
        <aside className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-3xl bg-[#232321] p-6 text-white shadow-sm">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold tracking-tight text-white">
                  Recent Activity
                </h2>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/80">
                  Sample Feed
                </span>
              </div>

              {/* Pastel quick snapshot blocks inspired by Screenshot 1's dark panel */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#FCE8D5] p-3.5 text-[#111111]">
                  <p className="text-[11px] font-semibold text-[#7E4826] uppercase">
                    Your Track
                  </p>
                  <p className="font-display mt-1 text-sm font-semibold">
                    B.Tech AI · Sem 1
                  </p>
                </div>
                <div className="rounded-2xl bg-[#DCF2F8] p-3.5 text-[#111111]">
                  <p className="text-[11px] font-semibold text-[#175D73] uppercase">
                    Core Focus
                  </p>
                  <p className="font-display mt-1 text-sm font-semibold">
                    {currentStudent.skills[0]} &amp; Web
                  </p>
                </div>
              </div>

              {/* Activity list */}
              <ul className="mt-6 space-y-4">
                {recentActivities.map((activity) => (
                  <li
                    key={activity.id}
                    className="flex items-start gap-3 border-b border-white/10 pb-3.5 last:border-b-0 last:pb-0"
                  >
                    <span
                      className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${activity.dotColor}`}
                    />
                    <div>
                      <p className="text-sm text-white/95">{activity.text}</p>
                      <p className="mt-0.5 text-xs text-white/55">
                        {activity.time}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-2xl bg-white/8 p-4">
              <p className="text-xs leading-relaxed text-white/75">
                Tip: Explore sample projects or check out teammate profiles to
                see how collaboration matching will work in v0.3.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
