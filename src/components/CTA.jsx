// Final call-to-action banner encouraging students to explore and join MakeMates

export default function CTA({ onPreviewNotice }) {
  return (
    <section id="join" className="pb-16 sm:pb-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-[#1F3EFF] p-8 text-white sm:p-12 lg:p-16">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-white/80 uppercase">
            <span className="h-2 w-2 rounded-full bg-white" />
            <span>Start Building</span>
          </div>

          <h2 className="mt-4 max-w-3xl text-3xl leading-[1.04] font-semibold tracking-tight sm:text-5xl lg:text-6xl">
            Let&apos;s build something students actually ship.
          </h2>

          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Find your people. Build your ideas. Whether you write your first
            lines of code or design interfaces, your next teammate is waiting.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onPreviewNotice && onPreviewNotice('Sign Up')}
              className="group inline-flex cursor-pointer items-center gap-3 rounded-full bg-white py-2 pr-2 pl-5 text-sm font-medium text-[#111111] transition-transform hover:-translate-y-0.5"
            >
              <span>Join MakeMates</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#111111] text-white transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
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
            </button>

            <a
              href="#projects"
              className="rounded-full border border-white/35 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/10"
            >
              Browse Sample Projects
            </a>
          </div>

          <div className="mt-10 border-t border-white/20 pt-5">
            <p className="font-mono text-[11px] tracking-wider text-white/70 uppercase">
              MakeMates v0.1 Preview
            </p>
            <p className="mt-1 text-base font-medium text-white">
              hello@makemates.dev
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
