// Accessible switch toggle using soft yellow (or active accent) for enabled state

export default function Toggle({ id, label, description, checked, onChange }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4 last:border-b-0 last:pb-0">
      <div>
        <label
          htmlFor={id}
          className="mm-settings-text cursor-pointer text-sm font-bold text-[#0F1115]"
        >
          {label}
        </label>
        {description && (
          <p className="mm-settings-subtext mt-0.5 text-xs leading-relaxed font-medium text-[#4B5563]">
            {description}
          </p>
        )}
      </div>

      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-all duration-200 active:scale-95 ${
          checked
            ? 'border-[#0F1115] bg-[var(--mm-accent)]'
            : 'border-[#D1D5DB] bg-[#E5E7EB]'
        }`}
      >
        <span
          className={`inline-block h-4 w-4 rounded-full bg-[#0F1115] transition-transform duration-200 ease-out ${
            checked ? 'translate-x-6' : 'translate-x-1'
          }`}
        />
      </button>
    </div>
  )
}
