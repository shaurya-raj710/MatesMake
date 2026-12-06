// Three-step workflow section on bold cobalt blue background

const steps = [
  {
    number: '01',
    tag: 'PROFILE',
    title: 'Create your profile.',
    description:
      'Share your current skills, the tech you want to learn next, your project interests, and your weekly availability.',
    isFeatured: true,
  },
  {
    number: '02',
    tag: 'DISCOVERY',
    title: 'Discover compatible teammates.',
    description:
      'Explore students and open project ideas matched to complementary strengths—so coders, designers, and researchers find each other fast.',
    isFeatured: false,
  },
  {
    number: '03',
    tag: 'BUILD',
    title: 'Build projects together.',
    description:
      'Form a focused team, agree on simple milestones, and turn half-finished ideas into real portfolio projects you are proud to demo.',
    isFeatured: false,
  },
]

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[#1F3EFF] py-16 text-white sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-2 font-mono text-[11px] tracking-wider text-white/80 uppercase">
            <span className="h-2 w-2 rounded-full bg-white" />
            <span>How It Works</span>
          </div>
          <h2 className="mt-4 text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
            Three steps. Zero guesswork.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-white/85 sm:text-lg">
            Finding reliable project teammates shouldn&apos;t depend on luck or
            last-minute group chats. Here is how MakeMates brings builders
            together.
          </p>
        </div>

        {/* Three step cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-3">
          {steps.map((step) => (
            <div
              key={step.number}
              className={
                step.isFeatured
                  ? 'flex flex-col justify-between rounded-2xl bg-white p-6 text-[#111111] transition-transform duration-200 hover:-translate-y-1 sm:p-7'
                  : 'flex flex-col justify-between rounded-2xl border border-white/25 bg-white/10 p-6 text-white transition-all duration-200 hover:-translate-y-1 hover:bg-white/15 sm:p-7'
              }
            >
              <div>
                <div className="flex items-center justify-between font-mono text-[11px] tracking-wider uppercase">
                  <span
                    className={
                      step.isFeatured ? 'text-[#1F3EFF]' : 'text-white/80'
                    }
                  >
                    Step {step.number}
                  </span>
                  <span
                    className={
                      step.isFeatured ? 'text-[#5C5C59]' : 'text-white/65'
                    }
                  >
                    {step.tag}
                  </span>
                </div>

                <p
                  className={`mt-5 text-5xl font-semibold tracking-tight sm:text-6xl ${
                    step.isFeatured ? 'text-[#1F3EFF]' : 'text-white'
                  }`}
                >
                  {step.number}
                </p>

                <h3 className="mt-6 text-xl font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm leading-relaxed ${
                    step.isFeatured ? 'text-[#5C5C59]' : 'text-white/85'
                  }`}
                >
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
