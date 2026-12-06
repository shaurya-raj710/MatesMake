import { useEffect, useRef, useState } from 'react'

// Accessible native <dialog> modal for editing basic profile fields in React state
export default function EditProfileModal({ isOpen, profile, onClose, onSave }) {
  const dialogRef = useRef(null)
  const pressedOutsideRef = useRef(false)
  const [formState, setFormState] = useState(profile)

  // Sync modal open/close state with the browser's native showModal() API
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      setFormState(profile)
      dialog.showModal()
    } else if (!isOpen && dialog.open) {
      dialog.close()
    }
  }, [isOpen, profile])

  function isPointerOutside(event, dialog) {
    const rect = dialog.getBoundingClientRect()
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
  }

  function handlePointerDown(event) {
    if (!dialogRef.current) return
    pressedOutsideRef.current = isPointerOutside(event, dialogRef.current)
  }

  function handlePointerUp(event) {
    if (!dialogRef.current) return
    if (pressedOutsideRef.current && isPointerOutside(event, dialogRef.current)) {
      onClose()
    }
    pressedOutsideRef.current = false
  }

  function handleChange(event) {
    const { name, value, type, checked } = event.target
    setFormState((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSave(formState)
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="edit-profile-heading"
      onClose={onClose}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      className="m-auto w-[min(92vw,34rem)] rounded-3xl border border-[#E4E7EC] bg-white p-0 text-[#0F1115] shadow-2xl"
    >
      <form onSubmit={handleSubmit} className="animate-pop p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-[#E4E7EC] pb-4">
          <div>
            <span className="inline-block rounded-full bg-[#FEF9C3] px-2.5 py-0.5 text-[11px] font-bold text-[#854D0E]">
              Preview Editor
            </span>
            <h2
              id="edit-profile-heading"
              className="font-display mt-1.5 text-xl font-bold text-[#0F1115]"
            >
              Edit Student Profile
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close edit profile modal"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E4E7EC] bg-[#F7F8FA] text-[#0F1115] transition-colors hover:bg-[#FEE2E2]"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="profile-name" className="block text-xs font-bold text-[#0F1115]">
              Full Name
            </label>
            <input
              id="profile-name"
              name="name"
              type="text"
              required
              autoFocus
              value={formState.name}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F7F8FA] px-3.5 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="profile-headline" className="block text-xs font-bold text-[#0F1115]">
              Headline
            </label>
            <input
              id="profile-headline"
              name="headline"
              type="text"
              required
              value={formState.headline}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F7F8FA] px-3.5 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="profile-course" className="block text-xs font-bold text-[#0F1115]">
                Course
              </label>
              <input
                id="profile-course"
                name="course"
                type="text"
                value={formState.course}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F7F8FA] px-3.5 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="profile-semester" className="block text-xs font-bold text-[#0F1115]">
                Semester
              </label>
              <input
                id="profile-semester"
                name="semester"
                type="text"
                value={formState.semester}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F7F8FA] px-3.5 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="profile-college" className="block text-xs font-bold text-[#0F1115]">
                College
              </label>
              <input
                id="profile-college"
                name="college"
                type="text"
                value={formState.college}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F7F8FA] px-3.5 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="profile-location" className="block text-xs font-bold text-[#0F1115]">
                Location
              </label>
              <input
                id="profile-location"
                name="location"
                type="text"
                value={formState.location}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F7F8FA] px-3.5 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#2563EB] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="profile-availability" className="block text-xs font-bold text-[#0F1115]">
              Availability
            </label>
            <input
              id="profile-availability"
              name="availability"
              type="text"
              value={formState.availability}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F7F8FA] px-3.5 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="profile-bio" className="block text-xs font-bold text-[#0F1115]">
              Bio
            </label>
            <textarea
              id="profile-bio"
              name="bio"
              rows={3}
              value={formState.bio}
              onChange={handleChange}
              className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F7F8FA] px-3.5 py-2 text-sm font-medium text-[#0F1115] focus:border-[#2563EB] focus:bg-white focus:outline-none"
            />
          </div>

          <label className="flex cursor-pointer items-center gap-3 rounded-xl bg-[#D1FAE5] px-4 py-2.5 text-sm font-bold text-[#065F46]">
            <input
              name="lookingForTeammates"
              type="checkbox"
              checked={formState.lookingForTeammates}
              onChange={handleChange}
              className="h-4 w-4 accent-[#2563EB]"
            />
            <span>Looking for teammates right now</span>
          </label>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#E4E7EC] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-full border border-[#E4E7EC] bg-white px-5 py-2 text-sm font-bold text-[#0F1115] transition-colors hover:bg-[#F1F3F6]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-full bg-[#2563EB] px-6 py-2 text-sm font-bold text-white transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] active:scale-[0.98]"
          >
            Save Changes
          </button>
        </div>
      </form>
    </dialog>
  )
}
