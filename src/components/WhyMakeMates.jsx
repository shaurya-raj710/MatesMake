// Why MakeMates / About section highlighting the four core value pillars

const benefits = [
  {
    number: '01',
    title: 'Skill-based collaboration',
    description:
      'Match with teammates based on real skills and learning goals—combining AI, web dev, mobile, and design strengths in one team.',
  },
  {
    number: '02',
    title: 'Discovering like-minded students',
    description:
      'Meet curious builders outside your immediate classroom circle who share your energy, curiosity, and preferred weekly schedule.',
  },
  {
    number: '03',
    title: 'Learning through real projects',
    description:
      'Bridge the gap between lectures and practical building by solving real problems, reviewing code, and shipping with peers.',
  },
  {
    number: '04',
    title: 'Turning ideas into reality',
    description:
      'Give rough notebook sketches clear roles and steady team accountability so ideas actually reach a working demo.',
  },
]

const highlights = [
  { value: '04', accent: '', label: 'Core collaboration pillars' },
  { value: '06', accent: '+', label: 'Featured project tracks' },
  { value: '03', accent: '', label: 'Simple steps to team up' },
  { value: '100', accent: '%', label: 'Built for student builders' },
]

export default function WhyMakeMates() {
  return (
    <section
      id="about"
      className="border-t border-black/10 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: section intro & visual summary card */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-[#5C5C59] uppercase">
              <span className="h-2 w-2 rounded-full bg-[#1F3EFF]" />
              <span>Why MakeMates</span>
            </div>

            <h2 className="mt-3 text-3xl leading-tight font-semibold tracking-tight text-[#111111] sm:text-5xl">
              Built for students ready to ship.
            </h2>

            <p className="mt-4 text-base leading-relaxed text-[#5C5C59]">
              Great student projects often stall because builders cannot find
              teammates with the missing pieces. MakeMates makes team discovery
              intentional, welcoming, and practical from semester one.
            </p>

            {/* Editorial contrast card inspired by reference FAQ/About card */}
            <div className="mt-8 rounded-3xl border border-black/10 bg-white p-6">
              <div className="rounded-2xl bg-[#F4F4F0] p-5">
                <p className="font-mono text-[11px] tracking-wider text-[#1F3EFF] uppercase">
                  Team Synergy Check
                </p>
                <p className="mt-2 text-lg font-semibold text-[#111111]">
                  Skills + Interests + Availability
                </p>
                <p className="mt-1.5 text-sm text-[#5C5C59]">
                  Every match starts with what you bring, what you want to
                  learn, and when you can actually build together.
                </p>
              </div>

              <a
                href="#how-it-works"
                className="group mt-5 inline-flex items-center gap-3 rounded-full bg-[#111111] py-2 pr-2 pl-5 text-sm font-medium text-white transition-colors hover:bg-[#1F3EFF]"
              >
                <span>See how matching works</span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#111111] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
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
          </div>

          {/* Right column: four structured reasons with hairline dividers */}
          <div className="divide-y divide-black/10 border-y border-black/10 lg:col-span-7">
            {benefits.map((item) => (
              <div
                key={item.number}
                className="flex flex-col gap-3 py-7 sm:flex-row sm:items-start sm:gap-8"
              >
                <span className="shrink-0 font-mono text-xs font-medium text-[#1F3EFF] sm:pt-1.5">
                  ({item.number})
                </span>
                <div>
                  <h3 className="text-xl font-semibold tracking-tight text-[#111111] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#5C5C59] sm:text-base">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom editorial stats row */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-black/10 pt-10 sm:grid-cols-4">
          {highlights.map((stat) => (
            <div key={stat.label}>
              <p className="text-3xl font-semibold tracking-tight text-[#111111] sm:text-4xl">
                {stat.value}
                {stat.accent && (
                  <span className="text-[#1F3EFF]">{stat.accent}</span>
                )}
              </p>
              <p className="mt-1.5 text-xs text-[#5C5C59] sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
