// Hero section in clean Blue, Bright Red, Black, and White editorial palette

export default function Hero() {
  return (
    <section id="home" className="pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top metadata strip */}
        <div className="animate-enter flex flex-wrap items-center justify-between gap-3 border-b border-[#E4E7EC] pb-4 text-[11px] font-semibold tracking-[0.08em] text-[#4B5563] uppercase">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
            <span>Student Collaboration Platform</span>
          </div>
          <span className="hidden sm:inline">MakeMates v0.1 — Campus &amp; Online</span>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#E62E2D] motion-safe:animate-pulse" />
            <span>Open for Builders</span>
          </div>
        </div>

        {/* Main Hero Headline */}
        <div className="mt-8 sm:mt-12">
          <h1 className="animate-enter animate-delay-1 max-w-4xl text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.98] font-semibold tracking-tight text-[#0F1115]">
            <span className="block">Find your</span>
            <span className="mt-1 flex flex-wrap items-center gap-3 sm:gap-5">
              {/* Pill visual strictly in Blue, Bright Red, and Black */}
              <span
                aria-hidden="true"
                className="group inline-flex h-12 items-center gap-1.5 rounded-full border border-[#E4E7EC] bg-white px-3 shadow-2xs transition-all duration-300 hover:scale-[1.03] hover:gap-2.5 sm:h-16 sm:px-4"
              >
                <span className="font-sans flex h-8 w-8 items-center justify-center rounded-full bg-[#2563EB] text-[11px] leading-none font-bold tracking-normal text-white transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-10 sm:w-10 sm:text-xs">
                  AI
                </span>
                <span className="font-sans flex h-8 w-8 items-center justify-center rounded-full bg-[#E62E2D] text-[11px] leading-none font-bold tracking-normal text-white transition-transform duration-300 group-hover:translate-y-0.5 sm:h-10 sm:w-10 sm:text-xs">
                  UI
                </span>
                <span className="font-sans flex h-8 w-8 items-center justify-center rounded-full bg-[#0F1115] text-[11px] leading-none font-bold tracking-normal text-white transition-transform duration-300 group-hover:-translate-y-0.5 sm:h-10 sm:w-10 sm:text-xs">
                  FE
                </span>
              </span>
              <span>people.</span>
            </span>
            <span className="mt-1 block">
              Build your ideas
              <span className="ml-1 inline-block h-2.5 w-2.5 rounded-xs bg-[#E62E2D] sm:h-3.5 sm:w-3.5" />
            </span>
          </h1>

          {/* Short platform description + CTA buttons */}
          <div className="animate-enter animate-delay-2 mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <p className="max-w-xl text-base leading-relaxed text-[#4B5563] sm:text-lg">
              MakeMates helps students discover compatible teammates based on
              skills, interests, and availability—so your side project ideas turn
              into fun collaborations, real prototypes, and shared wins.
            </p>

            {/* Primary & Secondary CTA pill buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#how-it-works"
                className="group inline-flex items-center gap-3 rounded-full bg-[#2563EB] py-2 pr-2 pl-5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] active:scale-[0.98]"
              >
                <span>Get Started</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#2563EB] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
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

              <a
                href="#projects"
                className="group inline-flex items-center gap-3 rounded-full border border-[#D1D5DB] bg-white py-2 pr-2 pl-5 text-sm font-medium text-[#0F1115] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0F1115] active:scale-[0.98]"
              >
                <span>Explore Projects</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0F1115] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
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
        </div>

        {/* Hero Bento Visual representing students collaborating */}
        <div className="animate-enter animate-delay-3 mt-12 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Crisp Bright Red flat showcase card with clean white inner cards */}
          <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl bg-[#E62E2D] p-6 text-white sm:min-h-[360px] sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1 text-[11px] font-semibold tracking-[0.06em] text-[#0F1115] uppercase shadow-2xs">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] motion-safe:animate-pulse" />
                Team Match Preview
              </span>
              <span className="text-[11px] font-semibold tracking-[0.06em] text-white/95 uppercase">
                Campus &amp; Online Friends
              </span>
            </div>

            {/* Visual diagram of 3 students collaborating together */}
            <div className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-4 text-[#0F1115] shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-xs font-bold text-white">
                    AR
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0F1115]">Aarav R.</p>
                    <p className="text-xs text-[#4B5563]">B.Tech AI · Sem 2</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4B5563]">
                  Into Python, ML models &amp; data experiments
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 text-[#0F1115] shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0F1115] text-xs font-bold text-white">
                    MS
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0F1115]">Meera S.</p>
                    <p className="text-xs text-[#4B5563]">CSE · Sem 3</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4B5563]">
                  Into React, Tailwind &amp; interactive UI
                </p>
              </div>

              <div className="rounded-2xl bg-white p-4 text-[#0F1115] shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:shadow-md">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#E62E2D] text-xs font-bold text-white">
                    KT
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#0F1115]">Kabir T.</p>
                    <p className="text-xs text-[#4B5563]">Design · Sem 2</p>
                  </div>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[#4B5563]">
                  Into Figma, user flows &amp; storytelling
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/25 pt-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs text-[#0F1115]">
                <span className="font-semibold">Project: StudySync AI</span>
                <span className="text-[#9CA3AF]">•</span>
                <span className="text-[#4B5563]">Building Together</span>
              </div>
              <span className="text-xs font-medium text-white/95">
                Collaborate at your own pace
              </span>
            </div>
          </div>

          {/* Right stacked cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Crisp Blue highlight card */}
            <div className="flex flex-1 flex-col justify-between rounded-3xl bg-[#2563EB] p-6 text-white transition-transform duration-300 hover:-translate-y-1 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.08em] text-white/90 uppercase">
                  • Matched by Fit
                </span>
                <a
                  href="#how-it-works"
                  aria-label="Jump to How It Works"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/35 text-white transition-all duration-200 hover:scale-105 hover:bg-white hover:text-[#2563EB]"
                >
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
                    <path
                      d="M6 14L14 6M14 6H7.5M14 6V12.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </a>
              </div>

              <div className="mt-6">
                <p className="font-display tabular-nums text-5xl font-semibold tracking-tight sm:text-6xl">
                  3×
                </p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/90">
                  Easier to start and finish student projects when skills,
                  curiosity, and free time click from day one.
                </p>
              </div>
            </div>

            {/* Bottom crisp white card */}
            <div className="rounded-3xl border border-[#E4E7EC] bg-white p-6 transition-transform duration-300 hover:-translate-y-1">
              <p className="text-[11px] font-semibold tracking-[0.08em] text-[#4B5563] uppercase">
                Popular Collaboration Tracks
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {[
                  'AI & Machine Learning',
                  'Web Apps',
                  'Hackathons',
                  'Campus Tools',
                  'UI/UX Design',
                  'Open Source',
                ].map((track) => (
                  <span
                    key={track}
                    className="rounded-full border border-[#E4E7EC] bg-[#F7F8FA] px-3 py-1 text-xs font-medium text-[#0F1115] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2563EB] hover:bg-[#EFF6FF]"
                  >
                    {track}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
