// Theme (Light, Dark, System Default) & Accent Colour selector

const themeOptions = [
  {
    id: 'light',
    label: 'Light Mode',
    description: 'Clean white surfaces with crisp black text.',
    previewBg: 'bg-white',
    previewBar: 'bg-[#F3F4F6]',
    previewDot: 'bg-[#FACC15]',
  },
  {
    id: 'dark',
    label: 'Dark Mode',
    description: 'Near-black workspace with soft yellow accents.',
    previewBg: 'bg-[#15171C]',
    previewBar: 'bg-[#262933]',
    previewDot: 'bg-[#FACC15]',
  },
  {
    id: 'system',
    label: 'System Default',
    description: 'Matches your operating system preference.',
    previewBg: 'bg-gradient-to-r from-white via-white to-[#15171C]',
    previewBar: 'bg-[#9CA3AF]',
    previewDot: 'bg-[#FACC15]',
  },
]

const accentOptions = [
  { id: 'yellow', label: 'Yellow (Default)', swatch: 'bg-[#FACC15]' },
  { id: 'blue', label: 'Cobalt Blue', swatch: 'bg-[#2563EB]' },
  { id: 'black', label: 'Monochrome Black', swatch: 'bg-[#0F1115]' },
]

export default function ThemeSelector({
  theme,
  accent,
  onThemeChange,
  onAccentChange,
}) {
  return (
    <div className="space-y-6">
      {/* Theme selection */}
      <div>
        <h3 className="mm-settings-text text-sm font-bold text-[#0F1115]">
          Theme
        </h3>
        <p className="mm-settings-subtext mt-0.5 text-xs font-medium text-[#4B5563]">
          Switch the workspace appearance immediately.
        </p>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {themeOptions.map((option) => {
            const isSelected = theme === option.id
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onThemeChange(option.id)}
                aria-pressed={isSelected}
                className={`flex cursor-pointer flex-col items-start rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-[#0F1115] bg-[var(--mm-accent-soft)] ring-2 ring-[var(--mm-accent)]'
                    : 'mm-settings-card border-[#E5E7EB] bg-white hover:border-[#9CA3AF]'
                }`}
              >
                {/* Visual miniature preview */}
                <div
                  className={`flex h-12 w-full items-center justify-between rounded-xl border border-black/10 px-3 ${option.previewBg}`}
                >
                  <span className={`h-2.5 w-14 rounded-full ${option.previewBar}`} />
                  <span className={`h-3 w-3 rounded-full ${option.previewDot}`} />
                </div>

                <span className={`mt-3 text-sm font-bold ${isSelected ? 'text-[#0F1115]' : 'mm-settings-text text-[#0F1115]'}`}>
                  {option.label}
                </span>
                <span className={`mt-0.5 text-xs font-medium ${isSelected ? 'text-[#374151]' : 'mm-settings-subtext text-[#4B5563]'}`}>
                  {option.description}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Accent colour selection */}
      <div className="border-t border-[#E5E7EB] pt-6">
        <h3 className="mm-settings-text text-sm font-bold text-[#0F1115]">
          Accent Colour
        </h3>
        <p className="mm-settings-subtext mt-0.5 text-xs font-medium text-[#4B5563]">
          Yellow is the primary MatesMake Settings highlight colour.
        </p>

        <div className="mt-3 flex flex-wrap gap-3">
          {accentOptions.map((item) => {
            const isSelected = accent === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onAccentChange(item.id)}
                aria-pressed={isSelected}
                className={`inline-flex cursor-pointer items-center gap-2.5 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all ${
                  isSelected
                    ? 'border-[#0F1115] bg-[var(--mm-accent-soft)] text-[#0F1115] ring-2 ring-[var(--mm-accent)]'
                    : 'mm-settings-card border-[#E5E7EB] bg-white text-[#374151] hover:border-[#9CA3AF]'
                }`}
              >
                <span
                  className={`h-4 w-4 rounded-full border border-black/15 ${item.swatch}`}
                />
                <span className={isSelected ? 'text-[#0F1115]' : 'mm-settings-text'}>{item.label}</span>
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
