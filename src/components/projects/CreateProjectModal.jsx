import { useEffect, useRef, useState } from 'react'
import {
  exploreCategoryOptions,
  exploreCollaborationOptions,
  exploreDifficultyOptions,
  exploreSkillOptions,
  exploreStatusOptions,
} from '../../data/exploreProjectsData'
import FilterDropdown from './FilterDropdown'

const emptyForm = {
  title: '',
  shortDescription: '',
  detailedDescription: '',
  category: exploreCategoryOptions[0],
  difficulty: 'Beginner',
  skills: [],
  customSkill: '',
  collaborationType: 'Remote',
  requiredMembers: 3,
  status: 'Recruiting',
}

const presetSkills = exploreSkillOptions.filter((skill) => skill !== 'Other')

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

  function toggleSkill(skillName) {
    setForm((prev) => {
      const exists = prev.skills.includes(skillName)
      return {
        ...prev,
        skills: exists
          ? prev.skills.filter((s) => s !== skillName)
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
        (s) => s.toLowerCase() === trimmed.toLowerCase()
      )
      return {
        ...prev,
        skills: exists ? prev.skills : [...prev.skills, trimmed],
        customSkill: '',
      }
    })
    if (errorMessage) setErrorMessage('')
  }

  function adjustMembers(delta) {
    setForm((prev) => ({
      ...prev,
      requiredMembers: Math.min(20, Math.max(1, prev.requiredMembers + delta)),
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    const title = form.title.trim()
    const shortDescription = form.shortDescription.trim()
    const detailedDescription = form.detailedDescription.trim()
    const pendingCustom = form.customSkill.trim()
    const finalSkills =
      pendingCustom &&
      !form.skills.some((s) => s.toLowerCase() === pendingCustom.toLowerCase())
        ? [...form.skills, pendingCustom]
        : form.skills

    if (!title || !shortDescription || !detailedDescription) {
      setErrorMessage('Please enter a project name and both descriptions.')
      return
    }
    if (finalSkills.length === 0) {
      setErrorMessage('Select or add at least one required skill.')
      return
    }

    onCreate({
      title,
      shortDescription,
      detailedDescription,
      category: form.category,
      difficulty: form.difficulty,
      skills: finalSkills,
      collaborationType: form.collaborationType,
      requiredMembers: form.requiredMembers,
      status: form.status,
    })
    onClose()
  }

  const customOnlySkills = form.skills.filter(
    (skill) => !presetSkills.includes(skill)
  )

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
      className="mm-settings-card m-auto max-h-[90dvh] w-[min(94vw,42rem)] overflow-y-auto rounded-2xl border border-[#DED7C8] bg-[#FCFBF7] p-0 text-[#161513] shadow-2xl"
    >
      <form noValidate onSubmit={handleSubmit} className="animate-panel">
        {/* Clean two-tone editorial header */}
        <div className="mm-surface-muted flex items-start justify-between gap-4 border-b border-[#E2DCD0] bg-[#EFEAE0] px-6 py-5 sm:px-7">
          <div>
            <h2
              id="create-project-heading"
              className="font-display mm-surface-text text-xl font-extrabold tracking-tight text-[#161513] sm:text-2xl"
            >
              Create a Project
            </h2>
            <p className="mm-surface-subtext mt-0.5 text-xs font-semibold text-[#4B4842] sm:text-sm">
              Share what you are building so compatible teammates can find you.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close create project modal"
            className="mm-surface-card mm-surface-text flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl border border-[#D6CFC0] bg-[#FCFBF7] text-[#161513] transition-colors hover:bg-[#E5DFD2]"
          >
            <svg viewBox="0 0 20 20" fill="none" className="h-4 w-4" aria-hidden="true">
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        <div className="space-y-5 p-6 sm:p-7">
          {errorMessage && (
            <div
              role="alert"
              className="rounded-xl border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-2.5 text-xs font-bold text-[#B91C1C]"
            >
              {errorMessage}
            </div>
          )}

          {/* Row 1: Project Name + Category */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
            <div className="sm:col-span-7">
              <label
                htmlFor="cp-title"
                className="mm-surface-text block text-xs font-bold text-[#161513]"
              >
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
                placeholder="Campus Study Hub"
                className="mm-surface-muted mm-surface-text mt-1.5 w-full rounded-xl border border-[#DED7C8] bg-[#F5F2EB] px-3.5 py-2.5 text-sm font-semibold text-[#161513] placeholder:text-[#7A746A] focus:border-[#161513] focus:bg-[#FCFBF7] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-5">
              <FilterDropdown
                id="cp-category"
                label="Category"
                value={form.category}
                options={exploreCategoryOptions}
                onChange={(val) =>
                  setForm((prev) => ({ ...prev, category: val }))
                }
              />
            </div>
          </div>

          {/* Row 2: Short Description */}
          <div>
            <label
              htmlFor="cp-short"
              className="mm-surface-text block text-xs font-bold text-[#161513]"
            >
              Short Description *
            </label>
            <input
              id="cp-short"
              name="shortDescription"
              type="text"
              required
              value={form.shortDescription}
              onChange={handleChange}
              placeholder="A brief summary shown on the project discovery card"
              className="mm-surface-muted mm-surface-text mt-1.5 w-full rounded-xl border border-[#DED7C8] bg-[#F5F2EB] px-3.5 py-2.5 text-sm font-semibold text-[#161513] placeholder:text-[#7A746A] focus:border-[#161513] focus:bg-[#FCFBF7] focus:outline-none"
            />
          </div>

          {/* Row 3: Detailed Description */}
          <div>
            <label
              htmlFor="cp-detailed"
              className="mm-surface-text block text-xs font-bold text-[#161513]"
            >
              Detailed Description *
            </label>
            <textarea
              id="cp-detailed"
              name="detailedDescription"
              rows={3}
              required
              value={form.detailedDescription}
              onChange={handleChange}
              placeholder="Describe the goal, what stage it is in, and how teammates can contribute..."
              className="mm-surface-muted mm-surface-text mt-1.5 w-full rounded-xl border border-[#DED7C8] bg-[#F5F2EB] px-3.5 py-2.5 text-sm font-semibold text-[#161513] placeholder:text-[#7A746A] focus:border-[#161513] focus:bg-[#FCFBF7] focus:outline-none"
            />
          </div>

          {/* Row 4: Interactive Skill Picker */}
          <div className="mm-surface-muted rounded-2xl border border-[#E2DCD0] bg-[#F5F2EB] p-4">
            <span className="mm-surface-text block text-xs font-bold text-[#161513]">
              Required Skills *
            </span>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {presetSkills.map((skill) => {
                const selected = form.skills.includes(skill)
                return (
                  <button
                    key={skill}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => toggleSkill(skill)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-bold transition-all active:scale-95 ${
                      selected
                        ? 'border-[#161513] bg-[#FACC15] text-[#161513]'
                        : 'mm-surface-card mm-surface-text border-[#DED7C8] bg-[#FCFBF7] text-[#3E3B36] hover:border-[#161513]'
                    }`}
                  >
                    {selected ? `✓ ${skill}` : skill}
                  </button>
                )
              })}

              {customOnlySkills.map((skill) => (
                <button
                  key={skill}
                  type="button"
                  aria-pressed="true"
                  onClick={() => toggleSkill(skill)}
                  className="cursor-pointer rounded-lg border border-[#161513] bg-[#FACC15] px-3 py-1.5 text-xs font-bold text-[#161513]"
                >
                  ✓ {skill} ×
                </button>
              ))}
            </div>

            <div className="mt-3 flex gap-2">
              <input
                id="cp-custom-skill"
                name="customSkill"
                type="text"
                value={form.customSkill}
                onChange={handleChange}
                onKeyDown={(event) => {
                  if (event.key === 'Enter') {
                    event.preventDefault()
                    handleAddCustomSkill()
                  }
                }}
                placeholder="Add another skill (e.g. Figma, Docker)"
                aria-label="Add custom skill"
                className="mm-surface-card mm-surface-text flex-1 rounded-lg border border-[#DED7C8] bg-[#FCFBF7] px-3 py-1.5 text-xs font-semibold text-[#161513] placeholder:text-[#7A746A] focus:border-[#161513] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleAddCustomSkill}
                className="cursor-pointer rounded-lg border border-[#161513] bg-[#161513] px-3.5 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#2F2D29]"
              >
                Add
              </button>
            </div>
          </div>

          {/* Row 5: Difficulty + Collaboration Mode segmented buttons */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="mm-surface-text mb-1.5 block text-xs font-bold text-[#161513]">
                Difficulty
              </span>
              <div className="mm-surface-muted grid grid-cols-3 gap-1 rounded-xl border border-[#DED7C8] bg-[#F5F2EB] p-1">
                {exploreDifficultyOptions.map((level) => {
                  const active = form.difficulty === level
                  return (
                    <button
                      key={level}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setForm((prev) => ({ ...prev, difficulty: level }))
                      }
                      className={`cursor-pointer rounded-lg py-2 text-xs font-bold transition-all ${
                        active
                          ? 'bg-[#FCFBF7] text-[#161513] shadow-2xs ring-1 ring-[#161513]/15'
                          : 'mm-surface-subtext text-[#4B4842] hover:text-[#161513]'
                      }`}
                    >
                      {level}
                    </button>
                  )
                })}
              </div>
            </div>

            <div>
              <span className="mm-surface-text mb-1.5 block text-xs font-bold text-[#161513]">
                Collaboration Type
              </span>
              <div className="mm-surface-muted grid grid-cols-3 gap-1 rounded-xl border border-[#DED7C8] bg-[#F5F2EB] p-1">
                {exploreCollaborationOptions.map((mode) => {
                  const active = form.collaborationType === mode
                  return (
                    <button
                      key={mode}
                      type="button"
                      aria-pressed={active}
                      onClick={() =>
                        setForm((prev) => ({
                          ...prev,
                          collaborationType: mode,
                        }))
                      }
                      className={`cursor-pointer rounded-lg py-2 text-xs font-bold transition-all ${
                        active
                          ? 'bg-[#FCFBF7] text-[#161513] shadow-2xs ring-1 ring-[#161513]/15'
                          : 'mm-surface-subtext text-[#4B4842] hover:text-[#161513]'
                      }`}
                    >
                      {mode}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Row 6: Team Size Stepper + Project Status */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <span className="mm-surface-text mb-1.5 block text-xs font-bold text-[#161513]">
                Required Team Members *
              </span>
              <div className="mm-surface-muted flex items-center justify-between rounded-xl border border-[#DED7C8] bg-[#F5F2EB] px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => adjustMembers(-1)}
                  aria-label="Decrease required members"
                  className="mm-surface-card mm-surface-text flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#DED7C8] bg-[#FCFBF7] text-base font-bold text-[#161513] hover:bg-[#EFEAE0]"
                >
                  −
                </button>
                <span className="mm-surface-text tabular-nums text-sm font-extrabold text-[#161513]">
                  {form.requiredMembers}{' '}
                  {form.requiredMembers === 1 ? 'member' : 'members'}
                </span>
                <button
                  type="button"
                  onClick={() => adjustMembers(1)}
                  aria-label="Increase required members"
                  className="mm-surface-card mm-surface-text flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#DED7C8] bg-[#FCFBF7] text-base font-bold text-[#161513] hover:bg-[#EFEAE0]"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <FilterDropdown
                id="cp-status"
                label="Project Status"
                value={form.status}
                options={exploreStatusOptions}
                onChange={(val) => setForm((prev) => ({ ...prev, status: val }))}
              />
            </div>
          </div>
        </div>

        {/* Clean footer */}
        <div className="mm-surface-muted flex flex-wrap items-center justify-between gap-3 border-t border-[#E2DCD0] bg-[#EFEAE0]/60 px-6 py-4 sm:px-7">
          <span className="mm-surface-subtext text-xs font-semibold text-[#5C5850]">
            Saved locally in your browser preview
          </span>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="mm-surface-card mm-surface-text cursor-pointer rounded-xl border border-[#D6CFC0] bg-[#FCFBF7] px-4 py-2 text-sm font-bold text-[#161513] transition-colors hover:bg-[#EAE4D7]"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="cursor-pointer rounded-xl bg-[#FACC15] px-5 py-2 text-sm font-extrabold text-[#161513] ring-1 ring-[#161513]/20 transition-all hover:-translate-y-0.5 hover:bg-[#FDE047] active:scale-[0.98]"
            >
              Create Project
            </button>
          </div>
        </div>
      </form>
    </dialog>
  )
}
