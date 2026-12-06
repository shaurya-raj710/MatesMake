import Reveal from './Reveal'

// Three-step workflow section on clean editorial Blue background
const steps = [
  {
    number: '01',
    tag: 'Profile',
    title: 'Create your profile.',
    description:
      'Share the skills you know, what you are excited to learn next, and the kinds of ideas you enjoy exploring.',
    isFeatured: true,
  },
  {
    number: '02',
    tag: 'Discovery',
    title: 'Discover compatible teammates.',
    description:
      'Meet fellow students whose strengths and interests complement yours—without awkward cold messages or guesswork.',
    isFeatured: false,
  },
  {
    number: '03',
    tag: 'Build',
    title: 'Build projects together.',
    description:
      'Team up around shared curiosity, learn by doing, and turn late-night notebook sketches into projects you love showing off.',
    isFeatured: false,
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#2563EB] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.08em] text-white/90 uppercase">
              <span className="h-2 w-2 rounded-full bg-[#E62E2D] ring-2 ring-white/40" />
              <span>How It Works</span>
            </div>
            <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
              Three steps. Zero guesswork.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/90 sm:text-lg">
              Finding project friends shouldn&apos;t depend on luck or
              last-minute group chats. Here is how MatesMake brings student
              builders together.
            </p>
          </div>
        </Reveal>

        {/* Three step cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.number} delayMs={index * 90}>
              <div
                className={
                  step.isFeatured
                    ? 'flex h-full flex-col justify-between rounded-2xl bg-white p-6 text-[#0F1115] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-lg sm:p-7'
                    : 'flex h-full flex-col justify-between rounded-2xl border border-white/25 bg-white/10 p-6 text-white transition-all duration-300 hover:-translate-y-1.5 hover:bg-white/15 sm:p-7'
                }
              >
                <div>
                  <div className="flex items-center justify-between text-[11px] font-semibold tracking-[0.08em] uppercase">
                    <span
                      className={
                        step.isFeatured ? 'text-[#E62E2D]' : 'text-white/90'
                      }
                    >
                      Step {step.number}
                    </span>
                    <span
                      className={
                        step.isFeatured ? 'text-[#4B5563]' : 'text-white/75'
                      }
                    >
                      {step.tag}
                    </span>
                  </div>

                  <p
                    className={`font-display tabular-nums mt-5 text-5xl font-semibold tracking-tight sm:text-6xl ${
                      step.isFeatured ? 'text-[#2563EB]' : 'text-white'
                    }`}
                  >
                    {step.number}
                  </p>

                  <h3 className="mt-6 text-xl font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      step.isFeatured ? 'text-[#4B5563]' : 'text-white/90'
                    }`}
                  >
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
