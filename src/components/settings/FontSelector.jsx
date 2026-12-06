// Typography selector for font family and global font size

const fontOptions = [
  {
    id: 'manrope',
    label: 'Plus Jakarta Sans (Default)',
    sample: 'Thick, warm geometric readability for daily student collaboration.',
    familyStyle: '"Plus Jakarta Sans", system-ui, sans-serif',
  },
  {
    id: 'jakarta',
    label: 'DM Sans',
    sample: 'Crisp, friendly editorial sans-serif with balanced weight.',
    familyStyle: '"DM Sans", system-ui, sans-serif',
  },
]

const sizeOptions = [
  { id: 'small', label: 'Small' },
  { id: 'medium', label: 'Medium' },
  { id: 'large', label: 'Large' },
]

export default function FontSelector({
  font,
  fontSize,
  onFontChange,
  onFontSizeChange,
}) {
  return (
    <div className="space-y-6 border-t border-[#E5E7EB] pt-6">
      {/* Font family */}
      <div>
        <h3 className="mm-settings-text text-sm font-bold text-[#0F1115]">
          Typography
        </h3>
        <p className="mm-settings-subtext mt-0.5 text-xs font-medium text-[#4B5563]">
          Pick a readable interface font across MatesMake.
        </p>

        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {fontOptions.map((option) => {
            const isSelected = font === option.id
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onFontChange(option.id)}
                aria-pressed={isSelected}
                style={{ fontFamily: option.familyStyle }}
                className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-[#0F1115] bg-[var(--mm-accent-soft)] ring-2 ring-[var(--mm-accent)]'
                    : 'mm-settings-card border-[#E5E7EB] bg-white hover:border-[#9CA3AF]'
                }`}
              >
                <span className={`block text-sm font-bold ${isSelected ? 'text-[#0F1115]' : 'mm-settings-text text-[#0F1115]'}`}>
                  {option.label}
                </span>
                <span className={`mt-1 block text-xs font-medium ${isSelected ? 'text-[#374151]' : 'mm-settings-subtext text-[#4B5563]'}`}>
                  {option.sample}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Font size */}
      <div>
        <h3 className="mm-settings-text text-sm font-bold text-[#0F1115]">
          Font Size
        </h3>
        <div className="mt-2.5 inline-flex flex-wrap gap-2">
          {sizeOptions.map((option) => {
            const isSelected = fontSize === option.id
            return (
              <button
                key={option.id}
                type="button"
                onClick={() => onFontSizeChange(option.id)}
                aria-pressed={isSelected}
                className={`cursor-pointer rounded-xl border px-4 py-2 text-xs font-bold transition-all ${
                  isSelected
                    ? 'border-[#0F1115] bg-[var(--mm-accent)] text-[var(--mm-accent-ink)]'
                    : 'mm-settings-card mm-settings-text border-[#E5E7EB] bg-white text-[#374151] hover:border-[#9CA3AF]'
                }`}
              >
                {option.label}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
