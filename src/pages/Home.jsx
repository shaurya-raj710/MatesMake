import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import HowItWorks from '../components/HowItWorks'
import FeaturedProjects from '../components/FeaturedProjects'
import WhyMakeMates from '../components/WhyMakeMates'
import CTA from '../components/CTA'
import Footer from '../components/Footer'

export default function Home() {
  const [noticeMessage, setNoticeMessage] = useState('')

  useEffect(() => {
    if (!noticeMessage) return

    const timerId = setTimeout(() => {
      setNoticeMessage('')
    }, 5000)

    return () => clearTimeout(timerId)
  }, [noticeMessage])

  function showPreviewNotice(label) {
    setNoticeMessage(
      `${label} is part of MakeMates v0.2. Right now you are viewing the v0.1 frontend landing page.`
    )
  }

  return (
    <div className="min-h-dvh bg-[#F7F8FA] text-[#0F1115]">
      <Navbar onPreviewNotice={showPreviewNotice} />

      <main>
        <Hero />
        <HowItWorks />
        <FeaturedProjects
          onProjectClick={(title) => showPreviewNotice(`"${title}" details`)}
        />
        <WhyMakeMates />
        <CTA onPreviewNotice={showPreviewNotice} />
      </main>

      <Footer />

      {/* Simple dismissible v0.1 preview notice so buttons feel responsive without fake auth */}
      {noticeMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-enter fixed right-4 bottom-4 left-4 z-50 mx-auto flex max-w-md items-start justify-between gap-4 rounded-2xl border border-white/10 bg-[#0F1115] p-4 text-sm text-white shadow-lg sm:left-auto"
        >
          <div>
            <p className="text-[11px] font-semibold tracking-[0.08em] text-[#60A5FA] uppercase">
              MakeMates v0.1 Preview
            </p>
            <p className="mt-1 leading-relaxed text-white/90">{noticeMessage}</p>
          </div>
          <button
            type="button"
            onClick={() => setNoticeMessage('')}
            aria-label="Dismiss message"
            className="shrink-0 cursor-pointer rounded-full bg-white/10 px-2.5 py-1 text-xs font-medium text-white transition-colors hover:bg-white/20"
          >
            Close
          </button>
        </div>
      )}
    </div>
  )
}
