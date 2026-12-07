import { useEffect, useRef, useState } from 'react'
import {
  exploreCollaborationOptions,
  exploreSkillOptions,
} from '../../data/exploreProjectsData'
import {
  teamCategoryOptions,
  teamVisibilityOptions,
} from '../../data/teamsData'
import FilterDropdown from '../projects/FilterDropdown'

const presetSkills = exploreSkillOptions.filter((skill) => skill !== 'Other')

const initialFormState = {
  name: '',
  projectName: '',
  description: '',
  category: teamCategoryOptions[0],
  visibility: teamVisibilityOptions[0],
  collaborationType: 'Remote',
  skills: [],
  customSkill: '',
  maxSize: 4,
}

let supportsDisplayTransitionCache

function canTransitionDisplay() {
  if (supportsDisplayTransitionCache !== undefined) {
    return supportsDisplayTransitionCache
  }
  if (
    typeof window === 'undefined' ||
    !window.CSS?.supports?.('transition-behavior', 'allow-discrete') ||
    !document.body
  ) {
    return false
  }
  const probe = document.createElement('div')
  probe.style.cssText =
    'transition: display 1s allow-discrete !important; display: block;'
  document.body.appendChild(probe)
  const initialDisplay = getComputedStyle(probe).display
  probe.style.display = 'none'
  supportsDisplayTransitionCache =
    initialDisplay === 'block' && getComputedStyle(probe).display === 'block'
  probe.remove()
  return supportsDisplayTransitionCache
}

function supportsTopLayerExit() {
  return Boolean(
    typeof window !== 'undefined' &&
      window.CSS?.supports?.('overlay', 'auto') &&
      canTransitionDisplay()
  )
}

async function closeTopLayer(element) {
  if (!element || !element.open) return

  if (!supportsTopLayerExit()) {
    element.setAttribute('data-closing', '')
    const animations = element.getAnimations
      ? element.getAnimations({ subtree: true })
      : []
    if (animations.length > 0) {
      await Promise.race([
        Promise.allSettled(animations.map((animation) => animation.finished)),
        new Promise((resolve) => setTimeout(resolve, 600)),
      ])
    }
    if (!element.hasAttribute('data-closing')) return
    element.removeAttribute('data-closing')
  }

  if (element.open) {
    element.close()
  }
}

// Native <dialog> modal for creating a new student team on MatesMake with top-layer transitions
export default function CreateTeamModal({ isOpen, onClose, onCreate }) {
  const dialogRef = useRef(null)
  const pressedOutsideRef = useRef(false)
  const [form, setForm] = useState(initialFormState)
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      dialog.removeAttribute('data-closing')
      if (!dialog.open) {
        setForm(initialFormState)
        setErrorMessage('')
        dialog.showModal()
      }
    } else if (dialog.open) {
      closeTopLayer(dialog)
    }
  }, [isOpen])

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    function handleCancel(event) {
      event.preventDefault()
      onClose()
    }

    dialog.addEventListener('cancel', handleCancel)
    return () => dialog.removeEventListener('cancel', handleCancel)
  }, [onClose])

  function isPointerOutside(event, dialog) {
    const rect = dialog.getBoundingClientRect()
    return (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
  }

  function handleFieldChange(event) {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errorMessage) setErrorMessage('')
  }

  function toggleSkill(skillName) {
    setForm((prev) => {
      const exists = prev.skills.includes(skillName)
      return {
        ...prev,
        skills: exists
          ? prev.skills.filter((skill) => skill !== skillName)
          : [...prev.skills, skillName],
      }
    })
    if (errorMessage) setErrorMessage('')
  }

  function handleAddCustomSkill() {
    const trimmed = form.customSkill.trim()
    if (!trimmed) return

    setForm((prev) => {
      const exists = prev.skills.some(
        (skill) => skill.toLowerCase() === trimmed.toLowerCase()
      )
      return {
        ...prev,
        skills: exists ? prev.skills : [...prev.skills, trimmed],
        customSkill: '',
      }
    })
    if (errorMessage) setErrorMessage('')
  }

  function adjustMaxSize(delta) {
    setForm((prev) => ({
      ...prev,
      maxSize: Math.max(2, Math.min(8, prev.maxSize + delta)),
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.name.trim()) {
      setErrorMessage('Please give your team a name.')
      return
    }
    if (!form.projectName.trim()) {
      setErrorMessage('Please enter the project name your team is building.')
      return
    }
    if (!form.description.trim()) {
      setErrorMessage('Please add a brief description of what your team is working on.')
      return
    }
    if (form.skills.length === 0) {
      setErrorMessage('Select at least one skill your team uses or needs.')
      return
    }

    onCreate({
      name: form.name.trim(),
      projectName: form.projectName.trim(),
      description: form.description.trim(),
      category: form.category,
      visibility: form.visibility,
      collaborationType: form.collaborationType,
      skills: form.skills,
      maxSize: form.maxSize,
    })
    onClose()
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="create-team-modal-title"
      onClose={() => {
        if (isOpen) onClose()
      }}
      onPointerDown={(event) => {
        if (event.target !== dialogRef.current) {
          pressedOutsideRef.current = false
          return
        }
        pressedOutsideRef.current = isPointerOutside(event, dialogRef.current)
      }}
      onPointerUp={(event) => {
        if (
          event.target === dialogRef.current &&
          pressedOutsideRef.current &&
          isPointerOutside(event, dialogRef.current)
        ) {
          onClose()
        }
        pressedOutsideRef.current = false
      }}
      className="teams-scope teams-dialog m-auto w-[min(94vw,640px)] max-h-[90vh] overflow-visible rounded-2xl border border-[#DED7CA] bg-transparent p-0 shadow-2xl"
    >
      <form
        onSubmit={handleSubmit}
        noValidate
        className="mm-surface-card flex max-h-[90vh] flex-col overflow-hidden rounded-2xl bg-[#FCFBF7]"
      >
        {/* Top Accent Strip */}
        <div aria-hidden="true" className="h-1.5 w-full shrink-0 bg-[#FACC15]" />

        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-[#E2DCD0] px-6 py-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FDE68A] bg-[#FEF3C7] px-2.5 py-0.5 text-xs font-bold text-[#854D0E]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EAB308]" aria-hidden="true" />
              New Squad
            </span>
            <h2
              id="create-team-modal-title"
              className="mm-surface-text teams-display mt-1.5 text-xl font-extrabold text-[#161513]"
            >
              Create a Team
            </h2>
            <p className="mm-surface-subtext text-xs font-medium text-[#5C5852]">
              Start a student squad, outline your project, and open roles for collaborators.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close create team modal"
            className="mm-surface-muted mm-surface-text flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#E2DCD0] bg-[#F5F2EB] text-[#4B4842] transition-colors hover:border-[#161513]"
          >
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="space-y-4 overflow-y-auto px-6 py-5">
          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-[#FECACA] bg-[#FEF2F2] px-3.5 py-2.5 text-xs font-bold text-[#B91C1C]"
            >
              {errorMessage}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="team-name-input"
                className="mm-surface-text mb-1 block text-xs font-bold text-[#161513]"
              >
                Team Name *
              </label>
              <input
                id="team-name-input"
                name="name"
                type="text"
                value={form.name}
                onChange={handleFieldChange}
                placeholder="e.g. PromptCrafters"
                className="mm-surface-muted mm-surface-text w-full rounded-xl border border-[#D6CFC2] px-3.5 py-2.5 text-sm font-medium outline-none transition-colors focus:border-[#161513] focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>

            <div>
              <label
                htmlFor="team-project-input"
                className="mm-surface-text mb-1 block text-xs font-bold text-[#161513]"
              >
                Project Name *
              </label>
              <input
                id="team-project-input"
                name="projectName"
                type="text"
                value={form.projectName}
                onChange={handleFieldChange}
                placeholder="e.g. Campus Notes Copilot"
                className="mm-surface-muted mm-surface-text w-full rounded-xl border border-[#D6CFC2] px-3.5 py-2.5 text-sm font-medium outline-none transition-colors focus:border-[#161513] focus:ring-2 focus:ring-[#FACC15]"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="team-description-input"
              className="mm-surface-text mb-1 block text-xs font-bold text-[#161513]"
            >
              Project Description *
            </label>
            <textarea
              id="team-description-input"
              name="description"
              rows={3}
              value={form.description}
              onChange={handleFieldChange}
              placeholder="What are you building and how will students collaborate?"
              className="mm-surface-muted mm-surface-text w-full rounded-xl border border-[#D6CFC2] px-3.5 py-2.5 text-sm font-medium outline-none transition-colors focus:border-[#161513] focus:ring-2 focus:ring-[#FACC15]"
            />
          </div>

          {/* Category + Visibility */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FilterDropdown
              id="team-category-select"
              label="Category"
              value={form.category}
              options={teamCategoryOptions}
              onChange={(value) => setForm((prev) => ({ ...prev, category: value }))}
            />
            <FilterDropdown
              id="team-visibility-select"
              label="Team Visibility"
              value={form.visibility}
              options={teamVisibilityOptions}
              onChange={(value) => setForm((prev) => ({ ...prev, visibility: value }))}
            />
          </div>

          {/* Collaboration Type + Max Team Size */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="mm-surface-subtext mb-1 block text-xs font-bold text-[#4B4842]">
                Collaboration Type
              </span>
              <div className="mm-surface-muted flex rounded-xl border border-[#D6CFC2] p-1">
                {exploreCollaborationOptions.map((option) => {
                  const selected = form.collaborationType === option
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() =>
                        setForm((prev) => ({ ...prev, collaborationType: option }))
                      }
                      className={`flex-1 rounded-lg px-2.5 py-1.5 text-xs font-bold transition-all ${
                        selected
                          ? 'bg-[#161513] text-white shadow-sm'
                          : 'mm-surface-subtext text-[#4B4842] hover:text-[#161513]'
                      }`}
                    >
                      {option}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <span className="mm-surface-subtext mb-1 block text-xs font-bold text-[#4B4842]">
                Maximum Team Size
              </span>
              <div className="mm-surface-muted flex items-center justify-between rounded-xl border border-[#D6CFC2] px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => adjustMaxSize(-1)}
                  aria-label="Decrease maximum team size"
                  className="mm-surface-card mm-surface-text teams-num flex h-7 w-7 items-center justify-center rounded-lg border border-[#D6CFC2] text-sm font-bold hover:border-[#161513]"
                >
                  -
                </button>
                <span className="mm-surface-text teams-num text-sm font-extrabold text-[#161513]">
                  {form.maxSize} students
                </span>
                <button
                  type="button"
                  onClick={() => adjustMaxSize(1)}
                  aria-label="Increase maximum team size"
                  className="mm-surface-card mm-surface-text teams-num flex h-7 w-7 items-center justify-center rounded-lg border border-[#D6CFC2] text-sm font-bold hover:border-[#161513]"
                >
                  +
                </button>
              </div>
            </div>
          </div>

          {/* Required Skills */}
          <div>
            <span className="mm-surface-text mb-1.5 block text-xs font-bold text-[#161513]">
              Required Skills *
            </span>
            <div className="flex flex-wrap gap-2">
              {presetSkills.map((skill) => {
                const selected = form.skills.includes(skill)
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => toggleSkill(skill)}
                    className={`rounded-lg border px-2.5 py-1 text-xs font-bold transition-all ${
                      selected
                        ? 'border-[#161513] bg-[#FACC15] text-[#161513]'
                        : 'mm-surface-muted mm-surface-subtext border-[#D6CFC2] text-[#4B4842] hover:border-[#161513]'
                    }`}
                  >
                    {selected ? `✓ ${skill}` : `+ ${skill}`}
                  </button>
                )
              })}
            </div>

            <div className="mt-2.5 flex gap-2">
              <input
                type="text"
                name="customSkill"
                value={form.customSkill}
                onChange={handleFieldChange}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    handleAddCustomSkill()
                  }
                }}
                placeholder="Add another skill (e.g. Figma, Docker)"
                className="mm-surface-muted mm-surface-text flex-1 rounded-xl border border-[#D6CFC2] px-3 py-2 text-xs font-medium outline-none focus:border-[#161513]"
              />
              <button
                type="button"
                onClick={handleAddCustomSkill}
                className="mm-surface-muted mm-surface-text rounded-xl border border-[#D6CFC2] px-3.5 py-2 text-xs font-bold hover:border-[#161513]"
              >
                Add
              </button>
            </div>

            {form.skills.length > 0 && (
              <div className="mt-2.5 flex flex-wrap gap-1.5">
                {form.skills.map((skill) => (
                  <span
                    key={skill}
                    className="inline-flex items-center gap-1 rounded-md bg-[#161513] px-2 py-0.5 text-[11px] font-bold text-white"
                  >
                    {skill}
                    <button
                      type="button"
                      onClick={() => toggleSkill(skill)}
                      aria-label={`Remove ${skill}`}
                      className="text-white/75 hover:text-[#FACC15]"
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mm-surface-muted flex items-center justify-end gap-2.5 border-t border-[#E2DCD0] px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="mm-surface-card mm-surface-text rounded-xl border border-[#D6CFC2] px-4 py-2 text-xs font-bold text-[#4B4842] transition-colors hover:border-[#161513]"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="teams-cta-btn rounded-xl bg-[#FACC15] px-5 py-2 text-xs font-extrabold text-[#161513]"
          >
            Create Team
          </button>
        </div>
      </form>
    </dialog>
  )
}
