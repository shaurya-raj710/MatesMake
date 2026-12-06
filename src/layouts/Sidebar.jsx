import { Link, NavLink } from 'react-router-dom'

const sidebarItems = [
  {
    label: 'Dashboard',
    to: '/app/dashboard',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <rect x="3.5" y="3.5" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <rect x="13.5" y="3.5" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <rect x="3.5" y="13.5" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.8" />
        <rect x="13.5" y="13.5" width="7" height="7" rx="2" stroke="currentColor" strokeWidth="1.8" />
      </svg>
    ),
  },
  {
    label: 'My Profile',
    to: '/app/profile',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="8.5" r="3.5" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M5 19.5C5.5 16 8.3 14 12 14C15.7 14 18.5 16 19 19.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: 'Explore Projects',
    to: '/app/projects',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <path
          d="M4 7.5C4 6.1 5.1 5 6.5 5H10L12 7H17.5C18.9 7 20 8.1 20 9.5V17.5C20 18.9 18.9 20 17.5 20H6.5C5.1 20 4 18.9 4 17.5V7.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'Find Teammates',
    to: '/app/teammates',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <circle cx="9.5" cy="9" r="3" stroke="currentColor" strokeWidth="1.8" />
        <circle cx="16.5" cy="10" r="2.2" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M4 19C4.5 15.8 6.8 14 9.5 14C12.2 14 14.5 15.8 15 19"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
        <path
          d="M16 14.5C18 14.8 19.5 16.2 20 18.5"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    label: 'My Requests',
    to: '/app/requests',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <path
          d="M5 6.5C5 5.4 5.9 4.5 7 4.5H17C18.1 4.5 19 5.4 19 6.5V14.5C19 15.6 18.1 16.5 17 16.5H10L6 20V16.5H7C5.9 16.5 5 15.6 5 14.5V6.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'My Teams',
    to: '/app/teams',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <path
          d="M12 4.5L19 8.2V15.8L12 19.5L5 15.8V8.2L12 4.5Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12 12L19 8.2M12 12V19.5M12 12L5 8.2"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    label: 'Settings',
    to: '/app/settings',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.8" />
        <path
          d="M19.4 15A1.6 1.6 0 0 0 19.7 16.8L19.8 16.9A2 2 0 1 1 17 19.7L16.9 19.6A1.6 1.6 0 0 0 15.1 19.3A1.6 1.6 0 0 0 14.1 20.8V21A2 2 0 1 1 10.1 21V20.9A1.6 1.6 0 0 0 9 19.4A1.6 1.6 0 0 0 7.2 19.7L7.1 19.8A2 2 0 1 1 4.3 17L4.4 16.9A1.6 1.6 0 0 0 4.7 15.1A1.6 1.6 0 0 0 3.2 14.1H3A2 2 0 1 1 3 10.1H3.1A1.6 1.6 0 0 0 4.6 9A1.6 1.6 0 0 0 4.3 7.2L4.2 7.1A2 2 0 1 1 7 4.3L7.1 4.4A1.6 1.6 0 0 0 8.9 4.7H9A1.6 1.6 0 0 0 10 3.2V3A2 2 0 1 1 14 3V3.1A1.6 1.6 0 0 0 15 4.6A1.6 1.6 0 0 0 16.8 4.3L16.9 4.2A2 2 0 1 1 19.7 7L19.6 7.1A1.6 1.6 0 0 0 19.3 8.9V9A1.6 1.6 0 0 0 20.8 10H21A2 2 0 1 1 21 14H20.9A1.6 1.6 0 0 0 19.4 15Z"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
]

export default function Sidebar({ isOpen, onClose, onLogoutClick }) {
  return (
    <>
      {/* Backdrop overlay on mobile screens when drawer is open */}
      {isOpen && (
        <div
          aria-hidden="true"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[1px] lg:hidden"
        />
      )}

      <aside
        aria-label="Application navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col justify-between border-r border-[#E4E7EC] bg-white px-4 py-6 transition-transform duration-300 ease-out lg:static lg:translate-x-0 ${
          isOpen ? 'translate-x-0 shadow-xl lg:shadow-none' : '-translate-x-full'
        }`}
      >
        <div>
          {/* Brand header */}
          <div className="flex items-center justify-between px-2">
            <Link
              to="/app/dashboard"
              onClick={onClose}
              className="font-display mm-settings-text flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#0F1115]"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#2563EB] text-white">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-5 w-5"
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
              <span>MatesMake</span>
            </Link>

            {/* Close drawer button on mobile */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close sidebar"
              className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg text-[#4B5563] hover:bg-[#F1F3F6] hover:text-[#0F1115] lg:hidden"
            >
              <svg viewBox="0 0 20 20" fill="none" className="h-5 w-5" aria-hidden="true">
                <path
                  d="M5 5L15 15M15 5L5 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Primary sidebar links */}
          <nav className="mt-8 space-y-1">
            {sidebarItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-[#0F1115] text-white'
                      : 'text-[#4B5563] hover:bg-[#F1F3F6] hover:text-[#0F1115]'
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Bottom area: link back to landing page + visual logout button */}
        <div className="space-y-1.5 border-t border-[#E4E7EC] pt-4">
          <Link
            to="/"
            className="flex items-center gap-3 rounded-xl px-3.5 py-2 text-xs font-medium text-[#4B5563] transition-colors hover:bg-[#F1F3F6] hover:text-[#0F1115]"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M12.5 5L7.5 10L12.5 15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Back to Landing Page</span>
          </Link>

          <button
            type="button"
            onClick={onLogoutClick}
            className="flex w-full cursor-pointer items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#4B5563] transition-colors hover:bg-[#FEF2F2] hover:text-[#E62E2D]"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" aria-hidden="true">
              <path
                d="M10 17L15 12L10 7"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15 12H3M15 4H18.5C19.6 4 20.5 4.9 20.5 6V18C20.5 19.1 19.6 20 18.5 20H15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <span>Logout</span>
          </button>
        </div>
      </aside>
    </>
  )
}
