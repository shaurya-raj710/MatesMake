import {
  avatarCollection,
  collaborationOptions,
  helpSupportItems,
  notificationOptions,
  privacyOptions,
} from '../../data/settingsData'
import AvatarSelector from './AvatarSelector'
import FontSelector from './FontSelector'
import SettingsSection from './SettingsSection'
import ThemeSelector from './ThemeSelector'
import Toggle from './Toggle'

// Helper to toggle an item inside an array preference (used in Collaboration Preferences)
function toggleArrayItem(list, item) {
  return list.includes(item)
    ? list.filter((entry) => entry !== item)
    : [...list, item]
}

export function AccountPanel({ draft, onChangeDraft, onSave, onPasswordClick }) {
  return (
    <SettingsSection
      title="Account"
      description="Manage your student account details and basic academic information."
      onSave={onSave}
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="acc-name" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
            Full Name
          </label>
          <input
            id="acc-name"
            type="text"
            value={draft.fullName}
            onChange={(e) => onChangeDraft({ ...draft, fullName: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="acc-email" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
            Email Address
          </label>
          <input
            id="acc-email"
            type="email"
            value={draft.email}
            onChange={(e) => onChangeDraft({ ...draft, email: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="acc-college" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
            College / University
          </label>
          <input
            id="acc-college"
            type="text"
            value={draft.college}
            onChange={(e) => onChangeDraft({ ...draft, college: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="acc-course" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
            Course
          </label>
          <input
            id="acc-course"
            type="text"
            value={draft.course}
            onChange={(e) => onChangeDraft({ ...draft, course: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="acc-semester" className="mm-settings-text block text-xs font-bold text-[#0F1115]">
            Semester
          </label>
          <input
            id="acc-semester"
            type="text"
            value={draft.semester}
            onChange={(e) => onChangeDraft({ ...draft, semester: e.target.value })}
            className="mt-1.5 w-full rounded-xl border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm font-semibold text-[#0F1115] focus:border-[#0F1115] focus:outline-none"
          />
        </div>

        <div className="flex flex-col justify-end">
          <button
            type="button"
            onClick={onPasswordClick}
            className="mm-settings-muted w-full cursor-pointer rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-4 py-2.5 text-sm font-bold text-[#0F1115] transition-colors hover:bg-[#F3F4F6]"
          >
            Change Password
          </button>
        </div>
      </div>

      {/* Account creation information */}
      <div className="mm-settings-muted flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] px-4 py-3 text-xs font-semibold">
        <span className="mm-settings-subtext text-[#4B5563]">
          Member since <strong className="mm-settings-text text-[#0F1115]">{draft.createdAt}</strong>
        </span>
        <span className="mm-settings-subtext text-[#6B7280]">
          Account ID: {draft.accountId} (Sample Data)
        </span>
      </div>
    </SettingsSection>
  )
}

export function ProfileAvatarPanel({ identity, onUpdateIdentity, onSave }) {
  return (
    <SettingsSection
      title="Profile & Avatar"
      description="Upload a custom picture preview or pick an illustrated student avatar."
      onSave={onSave}
    >
      <AvatarSelector
        selectedAvatarId={identity.selectedAvatarId || avatarCollection[0].id}
        profilePicture={identity.profilePicture}
        onSelectAvatar={(id) =>
          onUpdateIdentity({ selectedAvatarId: id, profilePicture: '' })
        }
        onUploadPicture={(dataUrl) =>
          onUpdateIdentity({ profilePicture: dataUrl })
        }
        onRemovePicture={() => onUpdateIdentity({ profilePicture: '' })}
      />
    </SettingsSection>
  )
}

export function AppearancePanel({ appearance, onUpdateAppearance, onSave }) {
  return (
    <SettingsSection
      title="Appearance"
      description="Choose your theme, accent highlight, typography, and comfortable text size."
      onSave={onSave}
    >
      <ThemeSelector
        theme={appearance.theme}
        accent={appearance.accent}
        onThemeChange={(theme) => onUpdateAppearance({ theme })}
        onAccentChange={(accent) => onUpdateAppearance({ accent })}
      />
      <FontSelector
        font={appearance.font}
        fontSize={appearance.fontSize}
        onFontChange={(font) => onUpdateAppearance({ font })}
        onFontSizeChange={(fontSize) => onUpdateAppearance({ fontSize })}
      />
    </SettingsSection>
  )
}

export function NotificationsPanel({ notifications, onUpdateNotifications, onSave }) {
  return (
    <SettingsSection
      title="Notifications"
      description="Control which collaboration alerts and updates you want to see."
      onSave={onSave}
    >
      <div className="space-y-4">
        {notificationOptions.map((item) => (
          <Toggle
            key={item.key}
            id={`notif-${item.key}`}
            label={item.label}
            description={item.description}
            checked={Boolean(notifications[item.key])}
            onChange={(value) => onUpdateNotifications({ [item.key]: value })}
          />
        ))}
      </div>
    </SettingsSection>
  )
}

export function PrivacyPanel({ privacy, onUpdatePrivacy, onSave }) {
  return (
    <SettingsSection
      title="Privacy"
      description="Decide what other MakeMates students can view on your profile."
      onSave={onSave}
    >
      <div className="space-y-4">
        {privacyOptions.map((item) => (
          <Toggle
            key={item.key}
            id={`privacy-${item.key}`}
            label={item.label}
            description={item.description}
            checked={Boolean(privacy[item.key])}
            onChange={(value) => onUpdatePrivacy({ [item.key]: value })}
          />
        ))}
      </div>
    </SettingsSection>
  )
}

export function CollaborationPanel({
  collaboration,
  onUpdateCollaboration,
  onSave,
}) {
  return (
    <SettingsSection
      title="Collaboration Preferences"
      description="Select the roles, project categories, availability, and collaboration style you prefer."
      onSave={onSave}
    >
      {/* Preferred roles */}
      <div>
        <h3 className="mm-settings-text text-sm font-bold text-[#0F1115]">
          Preferred Roles
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {collaborationOptions.roles.map((role) => {
            const active = collaboration.roles.includes(role)
            return (
              <button
                key={role}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onUpdateCollaboration({
                    roles: toggleArrayItem(collaboration.roles, role),
                  })
                }
                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                  active
                    ? 'border-[#0F1115] bg-[var(--mm-accent)] text-[var(--mm-accent-ink)]'
                    : 'mm-settings-card mm-settings-text border-[#E5E7EB] bg-white text-[#374151] hover:border-[#9CA3AF]'
                }`}
              >
                {role}
              </button>
            )
          })}
        </div>
      </div>

      {/* Preferred project categories */}
      <div className="border-t border-[#E5E7EB] pt-5">
        <h3 className="mm-settings-text text-sm font-bold text-[#0F1115]">
          Preferred Project Categories
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {collaborationOptions.categories.map((category) => {
            const active = collaboration.categories.includes(category)
            return (
              <button
                key={category}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onUpdateCollaboration({
                    categories: toggleArrayItem(collaboration.categories, category),
                  })
                }
                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                  active
                    ? 'border-[#0F1115] bg-[var(--mm-accent)] text-[var(--mm-accent-ink)]'
                    : 'mm-settings-card mm-settings-text border-[#E5E7EB] bg-white text-[#374151] hover:border-[#9CA3AF]'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>

      {/* Availability */}
      <div className="border-t border-[#E5E7EB] pt-5">
        <h3 className="mm-settings-text text-sm font-bold text-[#0F1115]">
          Availability
        </h3>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {collaborationOptions.availability.map((slot) => {
            const active = collaboration.availability.includes(slot)
            return (
              <button
                key={slot}
                type="button"
                aria-pressed={active}
                onClick={() =>
                  onUpdateCollaboration({
                    availability: toggleArrayItem(collaboration.availability, slot),
                  })
                }
                className={`cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-bold transition-all ${
                  active
                    ? 'border-[#0F1115] bg-[var(--mm-accent)] text-[var(--mm-accent-ink)]'
                    : 'mm-settings-card mm-settings-text border-[#E5E7EB] bg-white text-[#374151] hover:border-[#9CA3AF]'
                }`}
              >
                {slot}
              </button>
            )
          })}
        </div>
      </div>

      {/* Collaboration mode */}
      <div className="border-t border-[#E5E7EB] pt-5">
        <h3 className="mm-settings-text text-sm font-bold text-[#0F1115]">
          Collaboration Mode
        </h3>
        <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          {collaborationOptions.modes.map((mode) => {
            const active = collaboration.mode === mode
            return (
              <button
                key={mode}
                type="button"
                aria-pressed={active}
                onClick={() => onUpdateCollaboration({ mode })}
                className={`cursor-pointer rounded-xl border px-4 py-3 text-sm font-bold transition-all ${
                  active
                    ? 'border-[#0F1115] bg-[var(--mm-accent-soft)] text-[#0F1115] ring-2 ring-[var(--mm-accent)]'
                    : 'mm-settings-card mm-settings-text border-[#E5E7EB] bg-white text-[#374151] hover:border-[#9CA3AF]'
                }`}
              >
                {mode}
              </button>
            )
          })}
        </div>
      </div>
    </SettingsSection>
  )
}

export function AccessibilityPanel({ accessibility, onUpdateAccessibility, onSave }) {
  return (
    <SettingsSection
      title="Accessibility"
      description="Tune motion, text size, contrast, and focus visibility to make MakeMates comfortable."
      onSave={onSave}
    >
      <div className="space-y-4">
        <Toggle
          id="a11y-reduce-motion"
          label="Reduce animations"
          description="Minimizes page transitions and hover movement across the interface."
          checked={accessibility.reduceAnimations}
          onChange={(value) => onUpdateAccessibility({ reduceAnimations: value })}
        />
        <Toggle
          id="a11y-larger-text"
          label="Larger text"
          description="Increases base reading size on top of your chosen font size."
          checked={accessibility.largerText}
          onChange={(value) => onUpdateAccessibility({ largerText: value })}
        />
        <Toggle
          id="a11y-high-contrast"
          label="High contrast mode"
          description="Strengthens card and control borders for clearer separation."
          checked={accessibility.highContrast}
          onChange={(value) => onUpdateAccessibility({ highContrast: value })}
        />
        <Toggle
          id="a11y-clear-focus"
          label="Clear focus indicators"
          description="Shows bold yellow focus outlines when navigating with a keyboard."
          checked={accessibility.clearFocus}
          onChange={(value) => onUpdateAccessibility({ clearFocus: value })}
        />
      </div>
    </SettingsSection>
  )
}

export function HelpSupportPanel({ onSupportClick }) {
  return (
    <SettingsSection
      title="Help & Support"
      description="Documentation, policies, and feedback placeholders for MakeMates v0.2."
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {helpSupportItems.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSupportClick(item.title)}
            className="mm-settings-muted flex cursor-pointer flex-col items-start justify-between rounded-xl border border-[#E5E7EB] bg-[#F9FAFB] p-4 text-left transition-all hover:-translate-y-0.5 hover:border-[#0F1115]"
          >
            <span className="mm-settings-text text-sm font-bold text-[#0F1115]">
              {item.title}
            </span>
            <span className="mm-settings-subtext mt-1 text-xs leading-relaxed font-medium text-[#4B5563]">
              {item.description}
            </span>
          </button>
        ))}
      </div>
    </SettingsSection>
  )
}
