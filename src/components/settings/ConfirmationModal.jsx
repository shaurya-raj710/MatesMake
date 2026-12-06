import { useEffect, useRef } from 'react'

// Native <dialog> confirmation modal for destructive account actions (frontend demo only)
export default function ConfirmationModal({
  isOpen,
  title,
  message,
  confirmLabel = 'Understood',
  onClose,
}) {
  const dialogRef = useRef(null)
  const pressedOutsideRef = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen])

  function isPointerOutside(event, dialog) {
    const rect = dialog.getBoundingClientRect()
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="confirm-modal-title"
      onClose={onClose}
      onPointerDown={(event) => {
        if (dialogRef.current) {
          pressedOutsideRef.current = isPointerOutside(event, dialogRef.current)
        }
      }}
      onPointerUp={(event) => {
        if (
          dialogRef.current &&
          pressedOutsideRef.current &&
          isPointerOutside(event, dialogRef.current)
        ) {
          onClose()
        }
        pressedOutsideRef.current = false
      }}
      className="mm-settings-card m-auto w-[min(92vw,28rem)] rounded-2xl border border-[#E5E7EB] bg-white p-0 text-[#0F1115] shadow-xl"
    >
      <div className="animate-pop p-6">
        <span className="inline-block rounded-full bg-[#FEF2F2] px-3 py-1 text-xs font-bold text-[#DC2626]">
          Frontend Demonstration
        </span>

        <h2
          id="confirm-modal-title"
          className="font-display mm-settings-text mt-3 text-xl font-bold text-[#0F1115]"
        >
          {title}
        </h2>
        <p className="mm-settings-subtext mt-2 text-sm leading-relaxed font-medium text-[#4B5563]">
          {message}
        </p>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#E5E7EB] pt-4">
          <button
            type="button"
            autoFocus
            onClick={onClose}
            className="mm-settings-card mm-settings-text cursor-pointer rounded-xl border border-[#D1D5DB] bg-white px-4 py-2 text-sm font-bold text-[#0F1115] transition-colors hover:bg-[#F3F4F6]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-xl bg-[#DC2626] px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-[#B91C1C]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  )
}
