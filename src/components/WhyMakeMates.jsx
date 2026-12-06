import Reveal from './Reveal'

// Why MakeMates / About section highlighting the four core value pillars
const benefits = [
  {
    number: '01',
    title: 'Skill-based collaboration',
    description:
      'Team up around real interests and strengths—whether you enjoy AI experiments, frontend design, or simply learning something new together.',
  },
  {
    number: '02',
    title: 'Discovering like-minded students',
    description:
      'Meet friendly builders outside your immediate classroom circle who share your curiosity, vibe, and free time.',
  },
  {
    number: '03',
    title: 'Learning through real projects',
    description:
      'Move beyond textbook exercises by experimenting, debugging side by side, and growing your confidence through hands-on building.',
  },
  {
    number: '04',
    title: 'Turning ideas into reality',
    description:
      'Give rough notebook sketches a welcoming space and supportive mates so ideas actually turn into something you can demo.',
  },
]

const highlights = [
  { value: '04', accent: '', label: 'Core collaboration pillars' },
  { value: '06', accent: '+', label: 'Featured project ideas' },
  { value: '03', accent: '', label: 'Simple steps to team up' },
  { value: '100', accent: '%', label: 'Friendly & student-first' },
]

export default function WhyMakeMates() {
  return (
    <section id="about" className="border-t border-[#E4E7EC] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: section intro & visual summary card */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-[#4B5563] uppercase">
                <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                <span>Why MatesMake</span>
              </div>

              <h2 className="mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#0F1115] sm:text-5xl">
                Built for students who love making things.
              </h2>

              <p className="mt-4 text-base leading-relaxed text-[#4B5563]">
                Great student ideas often stay on paper because finding the
                right friends to build with feels hard. MatesMake makes
                collaboration approachable and fun from semester one.
              </p>

              {/* Editorial contrast card with bright solid red match check */}
              <div className="mt-8 rounded-3xl border border-[#E4E7EC] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-sm">
                <div className="rounded-2xl bg-[#E62E2D] p-5 text-white">
                  <p className="text-[11px] font-semibold tracking-[0.08em] text-white/90 uppercase">
                    Friendly Match Check
                  </p>
                  <p className="font-display mt-2 text-lg font-semibold text-white">
                    Skills + Curiosity + Vibe
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/95">
                    Every connection starts with what you enjoy, what you want
                    to explore, and mates who are excited to learn with you.
                  </p>
                </div>

                <a
                  href="#how-it-works"
                  className="group mt-5 inline-flex items-center gap-3 rounded-full bg-[#0F1115] py-2 pr-2 pl-5 text-sm font-medium text-white transition-all duration-200 hover:bg-[#2563EB] active:scale-[0.98]"
                >
                  <span>See how matching works</span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#0F1115] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-3.5 w-3.5">
                      <path
                        d="M6 14L14 6M14 6H7.5M14 6V12.5"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </a>
              </div>
            </Reveal>
          </div>

          {/* Right column: four structured reasons with clean numbers and hover rows */}
          <div className="divide-y divide-[#E4E7EC] border-y border-[#E4E7EC] lg:col-span-7">
            {benefits.map((item, index) => (
              <Reveal key={item.number} delayMs={index * 70}>
                <div className="group -mx-3 flex flex-col gap-3 rounded-2xl px-3 py-7 transition-colors duration-200 hover:bg-white sm:flex-row sm:items-start sm:gap-8">
                  <span className="font-display tabular-nums shrink-0 text-base font-semibold text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5 sm:pt-1">
                    ({item.number})
                  </span>
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-[#0F1115] sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#4B5563] sm:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bottom editorial stats row */}
        <Reveal delayMs={120}>
          <div className="mt-14 grid grid-cols-2 gap-6 border-t border-[#E4E7EC] pt-10 sm:grid-cols-4">
            {highlights.map((stat) => (
              <div key={stat.label}>
                <p className="font-display tabular-nums text-3xl font-semibold tracking-tight text-[#0F1115] sm:text-4xl">
                  {stat.value}
                  {stat.accent && (
                    <span className="text-[#E62E2D]">{stat.accent}</span>
                  )}
                </p>
                <p className="mt-1.5 text-xs text-[#4B5563] sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
