// Hero section with editorial typography, dual CTAs, and friendly collaboration visual

export default function Hero() {
  return (
    <section id="home" className="pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top metadata strip with clean sans-serif tracking */}
        <div className="animate-enter flex flex-wrap items-center justify-between gap-3 border-b border-black/10 pb-4 text-[11px] font-semibold tracking-[0.08em] text-[#5C5C59] uppercase">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#1F3EFF]" />
            <span>Student Collaboration Platform</span>
          </div>
          <span className="hidden sm:inline">MakeMates v0.1 — Campus &amp; Online</span>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 motion-safe:animate-pulse" />
            <span>Open for Builders</span>
          </div>
        </div>

        {/* Main Hero Headline */}
        <div className="mt-8 sm:mt-12">
          <h1 className="animate-enter animate-delay-1 max-w-4xl text-[clamp(2.6rem,7vw,5.4rem)] leading-[0.98] font-semibold tracking-tight text-[#111111]">
            <span className="block">Find your</span>
            <span className="mt-1 flex flex-wrap items-center gap-3 sm:gap-5">
              {/* Pill visual representing student friends teaming up */}
              <span
                aria-hidden="true"
                className="inline-flex h-12 items-center gap-1.5 rounded-full border border-black/10 bg-white px-4 shadow-xs transition-transform duration-300 hover:scale-105 sm:h-16 sm:px-5"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1F3EFF] text-xs font-semibold text-white sm:h-9 sm:w-9">
                  AI
                </span>
                <span className="-ml-2.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#111111] text-xs font-semibold text-white sm:h-9 sm:w-9">
                  UI
                </span>
                <span className="-ml-2.5 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-[#E7E6E0] text-xs font-semibold text-[#111111] sm:h-9 sm:w-9">
                  FE
                </span>
              </span>
              <span>people.</span>
            </span>
            <span className="mt-1 block">
              Build your ideas
              <span className="ml-1 inline-block h-2.5 w-2.5 bg-[#1F3EFF] sm:h-3.5 sm:w-3.5" />
            </span>
          </h1>

          {/* Short platform description + CTA buttons */}
          <div className="animate-enter animate-delay-2 mt-8 flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <p className="max-w-xl text-base leading-relaxed text-[#5C5C59] sm:text-lg">
              MakeMates helps students discover compatible teammates based on
              skills, interests, and availability—so your side project ideas turn
              into fun collaborations, real prototypes, and shared wins.
            </p>

            {/* Primary & Secondary CTA pill buttons */}
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#how-it-works"
                className="group inline-flex items-center gap-3 rounded-full bg-[#1F3EFF] py-2 pr-2 pl-5 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1631D9]"
              >
                <span>Get Started</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#1F3EFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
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
                className="group inline-flex items-center gap-3 rounded-full border border-black/20 bg-white py-2 pr-2 pl-5 text-sm font-medium text-[#111111] transition-all duration-200 hover:-translate-y-0.5 hover:border-black/40"
              >
                <span>Explore Projects</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-white transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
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
          {/* Left large collaboration showcase card */}
          <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden rounded-3xl bg-[#16171B] p-6 text-white sm:min-h-[360px] sm:p-8 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.06em] text-white/90 uppercase">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 motion-safe:animate-pulse" />
                Team Match Preview
              </span>
              <span className="text-[11px] font-medium tracking-[0.06em] text-white/55 uppercase">
                Campus &amp; Online Friends
              </span>
            </div>

            {/* Visual diagram of 3 students collaborating together */}
            <div className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition-all duration-200 hover:-translate-y-1 hover:bg-white/[0.1]">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1F3EFF] text-xs font-bold">
                    AR
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Aarav R.</p>
                    <p className="text-xs text-white/60">B.Tech AI · Sem 2</p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-white/75">
                  Into Python, ML models &amp; data experiments
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition-all duration-200 hover:-translate-y-1 hover:bg-white/[0.1]">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-500 text-xs font-bold text-[#111111]">
                    MS
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Meera S.</p>
                    <p className="text-xs text-white/60">CSE · Sem 3</p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-white/75">
                  Into React, Tailwind &amp; interactive UI
                </p>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/[0.06] p-4 transition-all duration-200 hover:-translate-y-1 hover:bg-white/[0.1]">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-300 text-xs font-bold text-[#111111]">
                    KT
                  </span>
                  <div>
                    <p className="text-sm font-semibold">Kabir T.</p>
                    <p className="text-xs text-white/60">Design · Sem 2</p>
                  </div>
                </div>
                <p className="mt-3 text-xs text-white/75">
                  Into Figma, user flows &amp; storytelling
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs text-white/90">
                <span className="font-medium">Project: StudySync AI</span>
                <span className="text-white/40">•</span>
                <span className="text-white/70">Building Together</span>
              </div>
              <span className="text-xs text-white/60">
                Collaborate at your own pace
              </span>
            </div>
          </div>

          {/* Right stacked cards */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {/* Vibrant cobalt highlight card */}
            <div className="flex flex-1 flex-col justify-between rounded-3xl bg-[#1F3EFF] p-6 text-white transition-transform duration-300 hover:-translate-y-1 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold tracking-[0.08em] text-white/85 uppercase">
                  • Matched by Fit
                </span>
                <a
                  href="#how-it-works"
                  aria-label="Jump to How It Works"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/30 text-white transition-colors hover:bg-white hover:text-[#1F3EFF]"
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
                <p className="font-display text-5xl font-semibold tracking-tight sm:text-6xl">
                  3×
                </p>
                <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/90">
                  Easier to start and finish student projects when skills,
                  curiosity, and free time click from day one.
                </p>
              </div>
            </div>

            {/* Bottom warm neutral card */}
            <div className="rounded-3xl border border-black/10 bg-white p-6 transition-transform duration-300 hover:-translate-y-1">
              <p className="text-[11px] font-semibold tracking-[0.08em] text-[#5C5C59] uppercase">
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
                    className="rounded-full border border-black/10 bg-[#F4F4F0] px-3 py-1 text-xs font-medium text-[#111111] transition-colors hover:border-[#1F3EFF]/40 hover:bg-[#1F3EFF]/5"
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
