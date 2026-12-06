import { useEffect, useState } from 'react'

// Reusable navigation links so desktop and mobile menus stay in sync
const navLinks = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'how-it-works', label: 'How It Works', href: '#how-it-works' },
  { id: 'projects', label: 'Explore Projects', href: '#projects' },
  { id: 'about', label: 'About', href: '#about' },
]

export default function Navbar({ onPreviewNotice }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  // Track page scroll for header shadow and highlight the currently visible section
  useEffect(() => {
    function handleScroll() {
      setIsScrolled(window.scrollY > 10)

      let currentId = 'home'
      for (const link of navLinks) {
        const sectionEl = document.getElementById(link.id)
        if (sectionEl && sectionEl.getBoundingClientRect().top <= 140) {
          currentId = link.id
        }
      }

      setActiveSection(currentId)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu when pressing Escape or resizing back to desktop width
  useEffect(() => {
    if (!isMenuOpen) return

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    function handleResize() {
      if (window.innerWidth >= 768) {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('resize', handleResize)
    }
  }, [isMenuOpen])

  function handleLinkClick(sectionId) {
    setIsMenuOpen(false)
    if (sectionId) {
      setActiveSection(sectionId)
    }
  }

  function handleAuthClick(actionName) {
    setIsMenuOpen(false)
    if (onPreviewNotice) {
      onPreviewNotice(actionName)
    }
  }

  return (
    <header
      className={`sticky top-0 z-40 border-b border-[#E4E7EC] bg-white/92 backdrop-blur-md transition-shadow duration-200 ${
        isScrolled ? 'shadow-xs' : ''
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Brand logo and name */}
        <a
          href="#home"
          onClick={() => handleLinkClick('home')}
          className="font-display flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0F1115]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#2563EB] text-white transition-transform duration-200 hover:scale-105">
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

        {/* Desktop navigation links — only the single active link gets a pill background */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => {
            const isCurrent = activeSection === link.id
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleLinkClick(link.id)}
                aria-current={isCurrent ? 'location' : undefined}
                className={`rounded-full px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                  isCurrent
                    ? 'bg-[#F1F3F6] text-[#0F1115]'
                    : 'text-[#4B5563] hover:text-[#0F1115]'
                }`}
              >
                {link.label}
              </a>
            )
          })}
        </nav>

        {/* Desktop action buttons */}
        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={() => handleAuthClick('Login')}
            className="cursor-pointer rounded-full px-4 py-2 text-sm font-medium text-[#0F1115] transition-colors hover:bg-[#F1F3F6] active:scale-[0.98]"
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => handleAuthClick('Sign Up')}
            className="cursor-pointer rounded-full bg-[#2563EB] px-4 py-2 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] active:scale-[0.98]"
          >
            Sign Up
          </button>
        </div>

        {/* Mobile menu toggle button */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-nav-menu"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#E4E7EC] bg-white text-[#0F1115] transition-colors hover:bg-[#F1F3F6] active:scale-95 md:hidden"
        >
          {isMenuOpen ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <path
                d="M6 6L18 18M18 6L6 18"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
              <path
                d="M4 7H20M4 12H20M4 17H20"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {isMenuOpen && (
        <div
          id="mobile-nav-menu"
          className="animate-pop border-t border-[#E4E7EC] bg-white px-4 py-4 md:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const isCurrent = activeSection === link.id
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => handleLinkClick(link.id)}
                  aria-current={isCurrent ? 'location' : undefined}
                  className={`rounded-xl px-3 py-2.5 text-base font-medium transition-colors ${
                    isCurrent
                      ? 'bg-[#F1F3F6] text-[#0F1115]'
                      : 'text-[#4B5563] hover:text-[#0F1115]'
                  }`}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-[#E4E7EC] pt-4">
            <button
              type="button"
              onClick={() => handleAuthClick('Login')}
              className="w-full cursor-pointer rounded-full border border-[#E4E7EC] bg-white px-4 py-2.5 text-sm font-medium text-[#0F1115] active:scale-[0.98]"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => handleAuthClick('Sign Up')}
              className="w-full cursor-pointer rounded-full bg-[#2563EB] px-4 py-2.5 text-sm font-medium text-white active:scale-[0.98]"
            >
              Sign Up
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
