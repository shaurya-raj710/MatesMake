import { useEffect, useRef, useState } from 'react'
import {
  exploreCategoryOptions,
  exploreCollaborationOptions,
  exploreDifficultyOptions,
  exploreSkillOptions,
  exploreStatusOptions,
} from '../../data/exploreProjectsData'

const emptyForm = {
  title: '',
  shortDescription: '',
  detailedDescription: '',
  category: exploreCategoryOptions[0],
  difficulty: 'Beginner',
  skillsText: '',
  collaborationType: 'Remote',
  requiredMembers: 3,
  status: 'Recruiting',
}

export default function CreateProjectModal({ isOpen, onClose, onCreate }) {
  const dialogRef = useRef(null)
  const pressedOutsideRef = useRef(false)
  const [form, setForm] = useState(emptyForm)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) {
      setForm(emptyForm)
      setErrorMessage('')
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

  function handleChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errorMessage) setErrorMessage('')
  }

  function handleAddSuggestedSkill(skillName) {
    const existing = form.skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    if (existing.includes(skillName)) return
    setForm((prev) => ({
      ...prev,
      skillsText: [...existing, skillName].join(', '),
    }))
    if (errorMessage) setErrorMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    const title = form.title.trim()
    const shortDescription = form.shortDescription.trim()
    const detailedDescription = form.detailedDescription.trim()
    const skills = form.skillsText
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
    const memberCount = Number(form.requiredMembers)

    if (!title || !shortDescription || !detailedDescription) {
      setErrorMessage('Please fill in the project name and both descriptions.')
      return
    }
    if (skills.length === 0) {
      setErrorMessage('Please add at least one required skill.')
      return
    }
    if (!Number.isInteger(memberCount) || memberCount < 1 || memberCount > 20) {
      setErrorMessage('Required team members must be between 1 and 20.')
      return
    }

    onCreate({
      title,
      shortDescription,
      detailedDescription,
      category: form.category,
      difficulty: form.difficulty,
      skills,
      collaborationType: form.collaborationType,
      requiredMembers: memberCount,
      status: form.status,
    })
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="create-project-heading"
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
      className="mm-settings-card m-auto w-[min(94vw,38rem)] rounded-2xl border border-[#E5E7EB] bg-white p-0 text-[#0F1115] shadow-xl"
    >
      <form noValidate onSubmit={handleSubmit} className="animate-pop p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4 border-b border-[#E5E7EB] pb-4">
          <div>
            <span className="inline-block rounded-full bg-[#FEF9C3] px-2.5 py-0.5 text-[11px] font-bold text-[#0F1115]">
              New Idea
            </span>
            <h2
              id="create-project-heading"
              className="font-display mm-settings-text mt-1.5 text-xl font-bold text-[#0F1115]"
            >
              Create Project
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close create project modal"
            className="mm-surface-muted mm-surface-text flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#E5E7EB] bg-[#F9FAFB] text-[#0F1115] hover:bg-[#F3F4F6]"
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

        {errorMessage && (
          <div
            role="alert"
            className="mt-4 rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-bold text-[#B91C1C]"
          >
            {errorMessage}
          </div>
        )}

        <div className="mt-5 space-y-4">
          <div>
            <label htmlFor="cp-title" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
              Project Name *
            </label>
            <input
              id="cp-title"
              name="title"
              type="text"
              autoFocus
              required
              value={form.title}
              onChange={handleChange}
              placeholder="e.g. StudyGroup Finder"
              className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cp-short" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
              Short Description *
            </label>
            <input
              id="cp-short"
              name="shortDescription"
              type="text"
              required
              value={form.shortDescription}
              onChange={handleChange}
              placeholder="One-line summary shown on the project card"
              className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2 text-sm font-medium text-[#0F1115] focus:border-[#0F1115] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="cp-detailed" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
              Detailed Description *
            </label>
            <textarea
              id="cp-detailed"
              name="detailedDescription"
              rows={3}
              required
              value={form.detailedDescription}
              onChange={handleChange}
              placeholder="What problem does it solve and what are you building?"
              className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2 text-sm font-medium text-[#0F1115] focus:border-[#0F1115] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor="cp-category" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
                Category
              </label>
              <select
                id="cp-category"
                name="category"
                value={form.category}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:bg-white focus:outline-none"
              >
                {exploreCategoryOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cp-difficulty" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
                Difficulty
              </label>
              <select
                id="cp-difficulty"
                name="difficulty"
                value={form.difficulty}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:bg-white focus:outline-none"
              >
                {exploreDifficultyOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="cp-skills" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
              Required Skills (comma separated) *
            </label>
            <input
              id="cp-skills"
              name="skillsText"
              type="text"
              required
              value={form.skillsText}
              onChange={handleChange}
              placeholder="e.g. Python, React, UI/UX Design"
              className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3.5 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:bg-white focus:outline-none"
            />
            <div className="mt-2 flex flex-wrap gap-1.5">
              {exploreSkillOptions
                .filter((item) => item !== 'Other')
                .map((skill) => (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => handleAddSuggestedSkill(skill)}
                    className="mm-surface-muted mm-surface-text cursor-pointer rounded-md border border-[#E5E7EB] bg-[#F3F4F6] px-2 py-0.5 text-[11px] font-semibold text-[#374151] hover:border-[#0F1115]"
                  >
                    + {skill}
                  </button>
                ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div>
              <label htmlFor="cp-collab" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
                Collaboration Type
              </label>
              <select
                id="cp-collab"
                name="collaborationType"
                value={form.collaborationType}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:bg-white focus:outline-none"
              >
                {exploreCollaborationOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="cp-members" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
                Required Members *
              </label>
              <input
                id="cp-members"
                name="requiredMembers"
                type="number"
                min={1}
                max={20}
                required
                value={form.requiredMembers}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="cp-status" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
                Project Status
              </label>
              <select
                id="cp-status"
                name="status"
                value={form.status}
                onChange={handleChange}
                className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-3 py-2 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:bg-white focus:outline-none"
              >
                {exploreStatusOptions.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-[#E5E7EB] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="mm-settings-card mm-settings-text cursor-pointer rounded-xl border border-[#D1D5DB] bg-white px-4 py-2 text-sm font-bold text-[#0F1115] hover:bg-[#F3F4F6]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="cursor-pointer rounded-xl bg-[#FACC15] px-5 py-2 text-sm font-bold text-[#0F1115] ring-1 ring-black/15 transition-all hover:-translate-y-0.5 hover:bg-[#FDE047] active:scale-[0.98]"
          >
            Create Project
          </button>
        </div>
      </form>
    </dialog>
  )
}
