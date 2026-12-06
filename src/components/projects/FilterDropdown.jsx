import { useEffect, useRef, useState } from 'react'

// Custom styled dropdown that avoids native OS blue <select> menus and matches MatesMake typography
export default function FilterDropdown({
  id,
  label,
  value,
  options,
  onChange,
  compact = false,
}) {
  const [isOpen, setIsOpen] = useState(false)
  const wrapperRef = useRef(null)

  const normalizedOptions = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  )

  const selectedOption =
    normalizedOptions.find((opt) => opt.value === value) || normalizedOptions[0]

  useEffect(() => {
    if (!isOpen) return

    function handlePointerDown(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.stopPropagation()
        setIsOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  return (
    <div ref={wrapperRef} className="relative">
      {label && (
        <label
          htmlFor={id}
          className="mm-surface-subtext mb-1 block text-[11px] font-bold text-[#4B4842]"
        >
          {label}
        </label>
      )}

      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className={`mm-surface-muted mm-surface-text flex w-full cursor-pointer items-center justify-between gap-2 rounded-lg border text-left transition-all duration-150 ${
          compact ? 'px-3 py-2 text-xs font-bold' : 'px-3.5 py-2.5 text-sm font-bold'
        } ${
          isOpen
            ? 'border-[#161513] bg-[#FCFBF7] ring-2 ring-[#FACC15]'
            : 'border-[#DED7C8] bg-[#F5F2EB] text-[#161513] hover:border-[#B9B09E]'
        }`}
      >
        <span className="truncate">{selectedOption?.label}</span>
        <svg
          viewBox="0 0 20 20"
          fill="none"
          aria-hidden="true"
          className={`h-4 w-4 shrink-0 text-[#4B4842] transition-transform duration-200 ${
            isOpen ? 'rotate-180' : ''
          }`}
        >
          <path
            d="M5.5 7.5L10 12L14.5 7.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {isOpen && (
        <ul
          role="listbox"
          aria-labelledby={id}
          className="animate-panel mm-surface-card absolute right-0 left-0 z-40 mt-1.5 max-h-60 min-w-[11rem] overflow-y-auto rounded-xl border border-[#DED7C8] bg-[#FCFBF7] p-1.5 shadow-lg"
        >
          {normalizedOptions.map((option) => {
            const isSelected = option.value === value
            return (
              <li key={option.value} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => {
                    onChange(option.value)
                    setIsOpen(false)
                  }}
                  className={`flex w-full cursor-pointer items-center justify-between rounded-lg px-3 py-2 text-left text-xs font-bold transition-colors ${
                    isSelected
                      ? 'bg-[#FEF3C7] text-[#161513]'
                      : 'mm-surface-text text-[#161513] hover:bg-[#EFEAE0]'
                  }`}
                >
                  <span className="truncate">{option.label}</span>
                  {isSelected && (
                    <span className="ml-2 h-2 w-2 shrink-0 rounded-full bg-[#161513]" />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
