// Dark editorial footer with navigation columns and oversized brand wordmark

export default function Footer() {
  return (
    <footer className="bg-[#0E0F12] pt-14 pb-8 text-white sm:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand summary */}
          <div className="md:col-span-5">
            <a
              href="#home"
              className="inline-flex items-center gap-2.5 text-lg font-bold tracking-tight text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F3EFF] text-white">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4.5 w-4.5"
                >
                  <circle cx="9" cy="9.5" r="2.75" stroke="currentColor" strokeWidth="2" />
                  <circle cx="15.5" cy="9.5" r="2.75" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M4.5 18.5C4.5 15.8 6.5 14 9 14C10.5 14 11.7 14.6 12.25 15.5C12.8 14.6 14 14 15.5 14C18 14 20 15.8 20 18.5"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span>MakeMates</span>
            </a>

            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/65">
              Find your people. Build your ideas. A student collaboration
              platform for turning campus ideas into real projects.
            </p>

            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11px] text-white/75">
              <span className="h-1.5 w-1.5 rounded-full bg-[#1F3EFF]" />
              <span>v0.1 Frontend Landing Page</span>
            </p>
          </div>

          {/* Navigation, Focus, and Social placeholder columns */}
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h3 className="font-mono text-[11px] tracking-wider text-white/45 uppercase">
                Pages
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a href="#home" className="transition-colors hover:text-white">
                    Home
                  </a>
                </li>
                <li>
                  <a
                    href="#how-it-works"
                    className="transition-colors hover:text-white"
                  >
                    How It Works
                  </a>
                </li>
                <li>
                  <a
                    href="#projects"
                    className="transition-colors hover:text-white"
                  >
                    Explore Projects
                  </a>
                </li>
                <li>
                  <a href="#about" className="transition-colors hover:text-white">
                    About
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] tracking-wider text-white/45 uppercase">
                Focus
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/65">
                <li>Skill-Based Matching</li>
                <li>Student Teammates</li>
                <li>Real-World Projects</li>
                <li>Weekly Availability</li>
              </ul>
            </div>

            <div>
              <h3 className="font-mono text-[11px] tracking-wider text-white/45 uppercase">
                Social
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                <li>
                  <a
                    href="#join"
                    className="transition-colors hover:text-white"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href="#join"
                    className="transition-colors hover:text-white"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="#join"
                    className="transition-colors hover:text-white"
                  >
                    X / Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="#join"
                    className="transition-colors hover:text-white"
                  >
                    Discord
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Oversized subtle watermark wordmark matching reference footer */}
        <div aria-hidden="true" className="mt-12 overflow-hidden sm:mt-16">
          <p className="text-center text-[clamp(3.2rem,14vw,10.5rem)] leading-none font-bold tracking-tight text-white/[0.08] select-none">
            makemates
          </p>
        </div>

        {/* Copyright bar */}
        <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>&copy; 2026 MakeMates. Student Collaboration Platform.</p>
          <p>Built with React &amp; Tailwind CSS · v0.1</p>
        </div>
      </div>
    </footer>
  )
}
