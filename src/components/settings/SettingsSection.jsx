// Reusable white/minimal card wrapper for each Settings section

export default function SettingsSection({
  title,
  description,
  children,
  onSave,
  saveLabel = 'Save Changes',
}) {
  return (
    <section className="mm-settings-card rounded-2xl border border-[#E5E7EB] bg-white p-6 sm:p-8">
      <div className="border-b border-[#E5E7EB] pb-5">
        <h2 className="font-display mm-settings-text text-xl font-bold tracking-tight text-[#0F1115] sm:text-2xl">
          {title}
        </h2>
        {description && (
          <p className="mm-settings-subtext mt-1 text-sm font-medium text-[#4B5563]">
            {description}
          </p>
        )}
      </div>

      <div className="mt-6 space-y-6">{children}</div>

      {onSave && (
        <div className="mt-8 flex items-center justify-end border-t border-[#E5E7EB] pt-5">
          <button
            type="button"
            onClick={onSave}
            className="cursor-pointer rounded-xl bg-[var(--mm-accent)] px-5 py-2.5 text-sm font-bold text-[var(--mm-accent-ink)] ring-1 ring-black/10 transition-all duration-150 hover:-translate-y-0.5 active:scale-[0.98]"
          >
            {saveLabel}
          </button>
        </div>
      )}
    </section>
  )
}
