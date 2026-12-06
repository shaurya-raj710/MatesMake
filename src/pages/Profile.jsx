import { useEffect, useState } from 'react'
import Reveal from '../components/Reveal'
import AchievementsBanner from '../components/profile/AchievementsBanner'
import CollaborationCard from '../components/profile/CollaborationCard'
import EditProfileModal from '../components/profile/EditProfileModal'
import ProfileHero from '../components/profile/ProfileHero'
import ProjectsShowcase from '../components/profile/ProjectsShowcase'
import SkillsAndInterests from '../components/profile/SkillsAndInterests'
import {
  initialProfile,
  skillCategories,
  studentAchievements,
  studentInterests,
  studentProjects,
} from '../data/profileData'

export default function Profile() {
  // Frontend-only React state so Edit Profile updates the view immediately
  const [profile, setProfile] = useState(initialProfile)
  const [isEditOpen, setIsEditOpen] = useState(false)
  const [saveMessage, setSaveMessage] = useState('')

  useEffect(() => {
    if (!saveMessage) return
    const timerId = setTimeout(() => setSaveMessage(''), 4000)
    return () => clearTimeout(timerId)
  }, [saveMessage])

  function handleSaveProfile(updatedProfile) {
    setProfile(updatedProfile)
    setSaveMessage('Profile updated in preview mode (frontend state only).')
  }

  return (
    <div className="space-y-8 pb-10">
      {/* A. Expressive Profile Hero & Bio */}
      <ProfileHero
        profile={profile}
        onEditClick={() => setIsEditOpen(true)}
      />

      {/* B & C. Skills & Playful Interests */}
      <Reveal delayMs={60}>
        <SkillsAndInterests
          skillCategories={skillCategories}
          interests={studentInterests}
        />
      </Reveal>

      {/* D. Collaboration Preferences */}
      <Reveal delayMs={80}>
        <CollaborationCard profile={profile} />
      </Reveal>

      {/* E. Student Projects Showcase */}
      <Reveal delayMs={80}>
        <ProjectsShowcase projects={studentProjects} />
      </Reveal>

      {/* F. Achievements & Activity Badges */}
      <Reveal delayMs={80}>
        <AchievementsBanner achievements={studentAchievements} />
      </Reveal>

      {/* Native <dialog> modal for editing profile fields */}
      <EditProfileModal
        isOpen={isEditOpen}
        profile={profile}
        onClose={() => setIsEditOpen(false)}
        onSave={handleSaveProfile}
      />

      {/* Friendly confirmation toast when profile changes are saved locally */}
      {saveMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop fixed right-4 bottom-4 left-4 z-50 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-[#E4E7EC] bg-[#0F1115] px-4 py-3 text-xs font-bold text-white shadow-lg sm:left-auto"
        >
          <span>{saveMessage}</span>
          <button
            type="button"
            onClick={() => setSaveMessage('')}
            className="shrink-0 cursor-pointer rounded-full bg-white/15 px-2.5 py-1 text-[11px] font-bold text-white hover:bg-white/25"
          >
            OK
          </button>
        </div>
      )}
    </div>
  )
}
