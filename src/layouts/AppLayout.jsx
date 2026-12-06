import { useEffect, useState } from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import { IllustratedAvatar } from '../components/settings/AvatarSelector'
import { useSettings } from '../context/useSettings'
import { avatarCollection } from '../data/settingsData'
import { currentStudent } from '../data/students'

// Maps each route path to a friendly page title for the top bar
function getPageTitle(pathname) {
  if (pathname.startsWith('/app/projects/')) return 'Project Details'
  switch (pathname) {
    case '/app/dashboard':
      return 'Dashboard'
    case '/app/profile':
      return 'My Profile'
    case '/app/projects':
      return 'Explore Projects'
    case '/app/teammates':
      return 'Find Teammates'
    case '/app/requests':
      return 'My Requests'
    case '/app/teams':
      return 'My Teams'
    case '/app/settings':
      return 'Settings'
    default:
      return 'MatesMake'
  }
}

export default function AppLayout() {
  const location = useLocation()
  const { settings } = useSettings()
  const [openPathname, setOpenPathname] = useState(null)
  const [previewNotice, setPreviewNotice] = useState('')
  const isSidebarOpen = openPathname === location.pathname
  const pageTitle = getPageTitle(location.pathname)
  const activeAvatar =
    avatarCollection.find(
      (item) => item.id === settings.identity.selectedAvatarId
    ) || avatarCollection[0]

  // Lock background scroll and listen for Escape while mobile drawer is open
  useEffect(() => {
    if (!isSidebarOpen) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setOpenPathname(null)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isSidebarOpen])

  useEffect(() => {
    if (!previewNotice) return
    const timer = setTimeout(() => setPreviewNotice(''), 4000)
    return () => clearTimeout(timer)
  }, [previewNotice])

  return (
    <div className="mm-app-shell flex min-h-dvh bg-[#F7F8FA] text-[#0F1115]">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setOpenPathname(null)}
        onLogoutClick={() =>
          setPreviewNotice(
            'Logout is visual only in v0.2 — authentication will arrive in a later milestone.'
          )
        }
      />

      {/* Right workspace: Top navigation bar + route content */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-[#E4E7EC] bg-white/92 backdrop-blur-md">
          <div className="flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
            {/* Left: mobile menu toggle + breadcrumb / page title */}
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setOpenPathname(location.pathname)}
                aria-label="Open navigation menu"
                className="mm-settings-card flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E4E7EC] bg-white text-[#0F1115] transition-colors hover:bg-[#F1F3F6] lg:hidden"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  <path
                    d="M4 7H20M4 12H20M4 17H20"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <div>
                <p className="mm-settings-subtext text-[11px] font-semibold tracking-[0.06em] text-[#6B7280] uppercase">
                  MatesMake / {pageTitle}
                </p>
                <h1 className="font-display mm-settings-text text-lg font-semibold tracking-tight text-[#0F1115] sm:text-xl">
                  {pageTitle}
                </h1>
              </div>
            </div>

            {/* Right: visual search bar, notification button, student profile */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {/* Visual-only search field */}
              <div className="mm-settings-muted hidden items-center gap-2 rounded-xl border border-[#E4E7EC] bg-[#F7F8FA] px-3.5 py-2 transition-colors focus-within:border-[#2563EB] focus-within:bg-white md:flex">
                <svg
                  viewBox="0 0 20 20"
                  fill="none"
                  className="h-4 w-4 text-[#6B7280]"
                  aria-hidden="true"
                >
                  <circle cx="9" cy="9" r="5.5" stroke="currentColor" strokeWidth="1.7" />
                  <path
                    d="M13.5 13.5L17 17"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
                <input
                  type="search"
                  placeholder="Search projects or skills..."
                  aria-label="Search projects or skills (visual preview)"
                  className="w-44 bg-transparent text-xs text-[#0F1115] placeholder:text-[#6B7280] focus:outline-none lg:w-52"
                />
              </div>

              {/* Visual-only notification icon with crisp bright-red dot */}
              <button
                type="button"
                onClick={() =>
                  setPreviewNotice(
                    'Notifications are visual placeholders in MatesMake v0.2.'
                  )
                }
                aria-label="Notifications"
                className="mm-settings-card relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E4E7EC] bg-white text-[#0F1115] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1]"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
                  <path
                    d="M18 8.5C18 5.4 15.3 3 12 3C8.7 3 6 5.4 6 8.5C6 13.5 4 15.5 4 15.5H20C20 15.5 18 13.5 18 8.5Z"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10.3 19C10.7 19.7 11.3 20 12 20C12.7 20 13.3 19.7 13.7 19"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="absolute top-2 right-2.5 h-2 w-2 rounded-full bg-[#E62E2D] ring-2 ring-white" />
              </button>

              {/* Student profile chip syncing with Settings avatar or uploaded picture */}
              <Link
                to="/app/profile"
                className="mm-settings-card flex items-center gap-2.5 rounded-xl border border-[#E4E7EC] bg-white p-1 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD5E1] sm:pr-3"
              >
                {settings.identity.profilePicture ? (
                  <img
                    src={settings.identity.profilePicture}
                    alt={settings.account.fullName}
                    className="h-9 w-9 rounded-xl border border-[#E5E7EB] object-cover"
                  />
                ) : (
                  <IllustratedAvatar avatar={activeAvatar} size="sm" />
                )}
                <div className="hidden text-left sm:block">
                  <p className="mm-settings-text text-xs font-semibold text-[#0F1115]">
                    {settings.account.fullName}
                  </p>
                  <p className="mm-settings-subtext text-[11px] text-[#6B7280]">
                    {currentStudent.program}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </header>

        {/* Active route page renders inside Outlet */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Honest preview notice for visual-only controls */}
      {previewNotice && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop fixed right-4 bottom-4 left-4 z-50 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl bg-[#0F1115] px-4 py-3 text-xs text-white shadow-lg sm:left-auto"
        >
          <span>{previewNotice}</span>
          <button
            type="button"
            onClick={() => setPreviewNotice('')}
            className="shrink-0 cursor-pointer rounded-full bg-white/15 px-2.5 py-1 font-medium text-white hover:bg-white/25"
          >
            Dismiss
          </button>
        </div>
      )}
    </div>
  )
}
