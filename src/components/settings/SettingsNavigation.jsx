// Left-side navigation panel for Settings on desktop + responsive mobile switcher

export default function SettingsNavigation({
  sections,
  activeSection,
  onSelectSection,
  onLogoutClick,
  onDeleteClick,
}) {
  return (
    <div className="space-y-4">
      {/* Mobile compact dropdown & scrollable pills */}
      <div className="lg:hidden">
        <label
          htmlFor="mobile-settings-nav"
          className="mm-settings-subtext mb-1.5 block text-xs font-bold tracking-wider text-[#4B5563] uppercase"
        >
          Settings Category
        </label>
        <select
          id="mobile-settings-nav"
          value={activeSection}
          onChange={(event) => onSelectSection(event.target.value)}
          className="mm-settings-card w-full rounded-xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F1115]"
        >
          {sections.map((section) => (
            <option key={section.id} value={section.id}>
              {section.label}
            </option>
          ))}
        </select>

        <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
          {sections.map((section) => {
            const isSelected = activeSection === section.id
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                className={`shrink-0 cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  isSelected
                    ? 'border-[#0F1115] bg-[var(--mm-accent)] text-[var(--mm-accent-ink)]'
                    : 'mm-settings-card border-[#E5E7EB] bg-white text-[#4B5563] hover:border-[#0F1115]'
                }`}
              >
                {section.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Desktop vertical settings navigation panel */}
      <aside
        aria-label="Settings sections"
        className="mm-settings-card hidden rounded-2xl border border-[#E5E7EB] bg-white p-3 lg:sticky lg:top-24 lg:block"
      >
        <nav className="space-y-1">
          {sections.map((section) => {
            const isSelected = activeSection === section.id
            return (
              <button
                key={section.id}
                type="button"
                onClick={() => onSelectSection(section.id)}
                aria-current={isSelected ? 'page' : undefined}
                className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-semibold transition-all duration-150 ${
                  isSelected
                    ? 'bg-[var(--mm-accent-soft)] text-[#0F1115] ring-1 ring-[var(--mm-accent)]'
                    : 'mm-settings-subtext text-[#4B5563] hover:translate-x-0.5 hover:bg-[#F3F4F6] hover:text-[#0F1115]'
                }`}
              >
                <span>{section.label}</span>
                {isSelected && (
                  <span className="h-2 w-2 rounded-full bg-[#0F1115]" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Account Actions separated cleanly at the bottom */}
        <div className="mt-5 border-t border-[#E5E7EB] pt-4">
          <p className="mm-settings-subtext px-3.5 text-[11px] font-bold tracking-wider text-[#6B7280] uppercase">
            Account Actions
          </p>
          <div className="mt-2 space-y-1">
            <button
              type="button"
              onClick={onLogoutClick}
              className="mm-settings-text flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2 text-left text-sm font-semibold text-[#0F1115] transition-colors hover:bg-[#F3F4F6]"
            >
              <span>Log Out</span>
            </button>
            <button
              type="button"
              onClick={onDeleteClick}
              className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3.5 py-2 text-left text-sm font-semibold text-[#DC2626] transition-colors hover:bg-[#FEF2F2]"
            >
              <span>Delete Account</span>
            </button>
          </div>
        </div>
      </aside>
    </div>
  )
}
