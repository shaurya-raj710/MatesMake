import { useState } from 'react'
import { Link } from 'react-router-dom'
import StudentAvatar from '../components/StudentAvatar'
import { useSettings } from '../context/useSettings'
import { recommendedProjects } from '../data/projects'
import {
  currentStudent,
  dashboardStats,
  recentActivities,
  recommendedTeammates,
  weeklyRhythm,
} from '../data/students'

// Strict 4-color editorial palette: Blue, Bright Red, Black, White
const statToneStyles = {
  blue: {
    iconBg: 'bg-[#EFF6FF]',
    iconText: 'text-[#2563EB]',
    badgeBg: 'bg-[#EFF6FF] text-[#1D4ED8]',
    stroke: '#2563EB',
    fill: '#DBEAFE',
    curve: 'M0 28 C18 26, 28 14, 46 18 C64 22, 76 6, 98 12 C110 15, 115 22, 120 20',
  },
  red: {
    iconBg: 'bg-[#FEF2F2]',
    iconText: 'text-[#E62E2D]',
    badgeBg: 'bg-[#FEF2F2] text-[#CC2221]',
    stroke: '#E62E2D',
    fill: '#FEE2E2',
    curve: 'M0 22 C20 12, 34 28, 52 20 C70 12, 84 24, 102 10 C110 4, 116 10, 120 14',
  },
  black: {
    iconBg: 'bg-[#F1F3F6]',
    iconText: 'text-[#0F1115]',
    badgeBg: 'bg-[#F1F3F6] text-[#0F1115]',
    stroke: '#0F1115',
    fill: '#E5E7EB',
    curve: 'M0 26 C18 28, 32 18, 48 16 C64 14, 78 24, 96 14 C106 8, 114 10, 120 8',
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
  const { settings } = useSettings()
  const firstName =
    settings.account.fullName.trim().split(' ')[0] || 'Rahul'

  // Interactive day selection for the Weekly Collaboration Rhythm chart
  const [selectedDay, setSelectedDay] = useState('Sat')
  const activeRhythmDay =
    weeklyRhythm.find((item) => item.day === selectedDay) || weeklyRhythm[0]

  return (
    <div className="space-y-6 pb-8">
      {/* A. Welcome Section with crisp Blue/Red/Black/White collaboration visual */}
      <section className="animate-enter mm-surface-card overflow-hidden rounded-3xl border border-[#E4E7EC] bg-white p-6 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#FEF2F2] px-3 py-1 text-xs font-semibold text-[#E62E2D]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#E62E2D]" />
              <span>Student Workspace · v0.2</span>
            </span>

            <h2 className="font-display mm-surface-text mt-4 text-2xl font-semibold tracking-tight text-[#0F1115] sm:text-4xl">
              Welcome back, {firstName}!
            </h2>
            <p className="mm-surface-subtext mt-2 max-w-lg text-sm leading-relaxed text-[#4B5563] sm:text-base">
              Ready to turn your ideas into something amazing?
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Link
                to="/app/projects"
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#2563EB] py-2.5 pr-3 pl-5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] active:scale-[0.98]"
              >
                <span>Explore Projects</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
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
                className="mm-surface-muted rounded-full border border-[#E4E7EC] bg-[#F7F8FA] px-5 py-2.5 text-sm font-medium text-[#0F1115] transition-colors hover:border-[#0F1115] hover:bg-white"
              >
                Find Teammates
              </Link>
            </div>
          </div>

          {/* Crisp UI-integrated team match snapshot graphic */}
          <div className="lg:col-span-5">
            <div className="mm-surface-muted rounded-2xl border border-[#E4E7EC] bg-[#F7F8FA] p-4 sm:p-5">
              <div className="flex items-center justify-between border-b border-[#E4E7EC] pb-3">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#E62E2D]" />
                  <span className="mm-surface-text text-xs font-semibold text-[#0F1115]">
                    Active Collaboration Pod
                  </span>
                </div>
                <span className="rounded-full bg-[#2563EB] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  Skill Sync
                </span>
              </div>

              {/* Three aligned student avatar cards connected cleanly */}
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="mm-surface-card flex flex-col items-center rounded-xl border border-[#E4E7EC] bg-white p-3 text-center transition-transform duration-200 hover:-translate-y-0.5">
                  <StudentAvatar variant="rahul" size="sm" />
                  <p className="mm-surface-text mt-2 text-xs font-semibold text-[#0F1115]">Rahul</p>
                  <span className="mt-1 rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[10px] font-semibold text-[#2563EB]">
                    Python
                  </span>
                </div>

                <div className="mm-surface-card flex flex-col items-center rounded-xl border border-[#E4E7EC] bg-white p-3 text-center transition-transform duration-200 hover:-translate-y-0.5">
                  <StudentAvatar variant="aditi" size="sm" />
                  <p className="mm-surface-text mt-2 text-xs font-semibold text-[#0F1115]">Aditi</p>
                  <span className="mt-1 rounded-full bg-[#FEF2F2] px-2 py-0.5 text-[10px] font-semibold text-[#E62E2D]">
                    Figma
                  </span>
                </div>

                <div className="mm-surface-card flex flex-col items-center rounded-xl border border-[#E4E7EC] bg-white p-3 text-center transition-transform duration-200 hover:-translate-y-0.5">
                  <StudentAvatar variant="arjun" size="sm" />
                  <p className="mm-surface-text mt-2 text-xs font-semibold text-[#0F1115]">Arjun</p>
                  <span className="mt-1 rounded-full bg-[#F1F3F6] px-2 py-0.5 text-[10px] font-semibold text-[#0F1115]">
                    React
                  </span>
                </div>
              </div>

              <div className="mt-3.5 flex items-center justify-between rounded-xl bg-[#0F1115] px-3.5 py-2.5 text-white">
                <span className="text-xs font-medium text-white/90">
                  Building: AI Study Assistant
                </span>
                <span className="h-2 w-2 rounded-full bg-[#E62E2D]" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* B. Four Statistics Cards with crisp Blue, Bright Red, and Black accents */}
      <section aria-label="Student statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {dashboardStats.map((stat, index) => {
            const style = statToneStyles[stat.tone]
            return (
              <div
                key={stat.id}
                style={{ animationDelay: `${index * 55}ms` }}
                className="animate-pop mm-surface-card flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBg} ${style.iconText}`}
                  >
                    <StatIcon id={stat.id} />
                  </span>
                  <p className="mm-surface-text text-sm font-semibold text-[#1F2937]">
                    {stat.label}
                  </p>
                </div>

                <div className="mt-4 flex items-end justify-between gap-2">
                  <div>
                    <p className="mm-surface-text tabular-nums text-3xl font-bold tracking-tight text-[#0F1115]">
                      {stat.value}
                    </p>
                    <span
                      className={`mt-1.5 inline-block whitespace-nowrap rounded-lg px-2.5 py-0.5 text-[11px] font-semibold ${style.badgeBg}`}
                    >
                      {stat.note}
                    </span>
                  </div>

                  {/* Clean sparkline curve */}
                  <svg
                    viewBox="0 0 120 34"
                    fill="none"
                    className="h-9 w-24 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      d={`${style.curve} L120 34 L0 34 Z`}
                      fill={style.fill}
                      fillOpacity="0.65"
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
              className="font-display mm-surface-text text-xl font-semibold tracking-tight text-[#0F1115] sm:text-2xl"
            >
              Recommended Projects
            </h2>
            <p className="mm-surface-subtext mt-0.5 text-sm text-[#4B5563]">
              Projects looking for enthusiastic student teammates right now.
            </p>
          </div>
          <Link
            to="/app/projects"
            className="text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
          >
            View all →
          </Link>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-5 md:grid-cols-3">
          {recommendedProjects.map((project) => (
            <article
              key={project.id}
              className="mm-surface-card group flex flex-col justify-between rounded-2xl border border-[#E4E7EC] bg-white p-5 transition-all duration-200 hover:-translate-y-1 hover:border-[#2563EB]/40 hover:shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${project.accentBg} ${project.accentText}`}
                  >
                    {project.category}
                  </span>
                  <span className="mm-surface-subtext tabular-nums text-xs font-semibold text-[#374151]">
                    {project.teamMembers} members
                  </span>
                </div>

                <h3 className="font-display mm-surface-text mt-4 text-lg font-semibold tracking-tight text-[#0F1115]">
                  {project.title}
                </h3>
                <p className="mm-surface-subtext mt-2 text-sm leading-relaxed text-[#4B5563]">
                  {project.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="mm-surface-muted rounded-full border border-[#E4E7EC] bg-[#F7F8FA] px-2.5 py-1 text-xs font-medium text-[#0F1115]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#E4E7EC] pt-4">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#E62E2D]" />
                  {project.status}
                </span>

                <Link
                  to={`/app/projects/${project.id}`}
                  className="rounded-full bg-[#0F1115] px-4 py-1.5 text-xs font-semibold text-white transition-colors group-hover:bg-[#2563EB]"
                >
                  View Project
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* D & E. Bottom Split: Recommended Teammates + Collaboration Rhythm on left; Black Activity Panel on right */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          {/* D. Recommended Teammates */}
          <section aria-labelledby="recommended-teammates-heading">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2
                  id="recommended-teammates-heading"
                  className="font-display mm-surface-text text-xl font-semibold tracking-tight text-[#0F1115] sm:text-2xl"
                >
                  Recommended Teammates
                </h2>
                <p className="mm-surface-subtext mt-0.5 text-sm text-[#4B5563]">
                  Students whose interests and skills complement yours.
                </p>
              </div>
              <Link
                to="/app/teammates"
                className="text-sm font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
              >
                Browse mates →
              </Link>
            </div>

            <div className="mt-4 space-y-3.5">
              {recommendedTeammates.map((student) => (
                <div
                  key={student.id}
                  className="mm-surface-card flex flex-col justify-between gap-4 rounded-2xl border border-[#E4E7EC] bg-white p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] hover:shadow-xs sm:flex-row sm:items-center sm:p-5"
                >
                  <div className="flex items-start gap-4 sm:items-center">
                    <StudentAvatar variant={student.avatarVariant} size="md" />
                    <div>
                      <h3 className="font-display mm-surface-text text-base font-semibold text-[#0F1115]">
                        {student.name}
                      </h3>
                      <p className="mm-surface-subtext text-xs font-medium text-[#4B5563]">
                        {student.role}
                      </p>
                      <div className="mt-2.5 flex flex-wrap gap-1.5">
                        {student.skills.map((skill) => (
                          <span
                            key={skill}
                            className="mm-surface-muted rounded-full border border-[#E4E7EC] bg-[#F7F8FA] px-2.5 py-0.5 text-xs font-medium text-[#1F2937]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <Link
                    to="/app/teammates"
                    className="mm-surface-muted self-start rounded-full border border-[#E4E7EC] bg-[#F7F8FA] px-4 py-2 text-xs font-semibold text-[#0F1115] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white sm:self-center"
                  >
                    View Profile
                  </Link>
                </div>
              ))}
            </div>
          </section>

          {/* Interactive Weekly Collaboration Rhythm bar chart (Blue, Bright Red, Black) */}
          <section
            aria-labelledby="collaboration-rhythm-heading"
            className="mm-surface-card rounded-3xl border border-[#E4E7EC] bg-white p-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2
                  id="collaboration-rhythm-heading"
                  className="font-display mm-surface-text text-lg font-semibold tracking-tight text-[#0F1115]"
                >
                  Collaboration Rhythm
                </h2>
                <p className="mm-surface-subtext text-xs text-[#4B5563]">
                  Sample weekly activity across {activeRhythmDay.day} — click a
                  bar to inspect
                </p>
              </div>
              <div className="mm-surface-subtext flex items-center gap-3 text-[11px] font-medium text-[#4B5563]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                  Ideas ({activeRhythmDay.ideas})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#E62E2D]" />
                  Building ({activeRhythmDay.building})
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#0F1115]" />
                  Pairing ({activeRhythmDay.pairing})
                </span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-7 items-end gap-2 sm:gap-4">
              {weeklyRhythm.map((item) => {
                const isSelected = item.day === selectedDay
                return (
                  <button
                    key={item.day}
                    type="button"
                    onClick={() => setSelectedDay(item.day)}
                    aria-pressed={isSelected}
                    className={`group flex cursor-pointer flex-col items-center gap-2 rounded-2xl py-2 transition-colors ${
                      isSelected ? 'bg-[#F1F3F6]' : 'hover:bg-[#F7F8FA]'
                    }`}
                  >
                    <div className="flex h-28 flex-col justify-end gap-1">
                      <span
                        className="w-2.5 rounded-full bg-[#0F1115] transition-all duration-300 group-hover:scale-y-105"
                        style={{ height: `${item.pairing}px` }}
                      />
                      <span
                        className="w-2.5 rounded-full bg-[#E62E2D] transition-all duration-300 group-hover:scale-y-105"
                        style={{ height: `${item.building}px` }}
                      />
                      <span
                        className="w-2.5 rounded-full bg-[#2563EB] transition-all duration-300 group-hover:scale-y-105"
                        style={{ height: `${item.ideas}px` }}
                      />
                    </div>
                    <span
                      className={`text-[11px] font-semibold ${
                        isSelected ? 'text-[#0F1115]' : 'text-[#6B7280]'
                      }`}
                    >
                      {item.day}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>
        </div>

        {/* E. Recent Activity & Student Snapshot in crisp Black panel */}
        <aside className="lg:col-span-5">
          <div className="flex h-full flex-col justify-between rounded-3xl bg-[#0F1115] p-6 text-white">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold tracking-tight text-white">
                  Recent Activity
                </h2>
                <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-white/80">
                  Sample Feed
                </span>
              </div>

              {/* Clean Blue & Bright Red tinted snapshot cards */}
              <div className="mt-5 grid grid-cols-2 gap-3">
                <div className="rounded-2xl bg-[#EFF6FF] p-3.5 text-[#0F1115]">
                  <p className="text-[11px] font-semibold text-[#2563EB] uppercase">
                    Your Track
                  </p>
                  <p className="font-display mt-1 text-sm font-semibold">
                    B.Tech AI · Sem 1
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FEF2F2] p-3.5 text-[#0F1115]">
                  <p className="text-[11px] font-semibold text-[#E62E2D] uppercase">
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

            <div className="mt-6 rounded-2xl border border-white/12 bg-white/6 p-4">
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
