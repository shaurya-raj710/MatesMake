import { useEffect, useState } from 'react'
import ConfirmationModal from '../components/settings/ConfirmationModal'
import SettingsNavigation from '../components/settings/SettingsNavigation'
import {
  AccessibilityPanel,
  AccountPanel,
  AppearancePanel,
  CollaborationPanel,
  HelpSupportPanel,
  NotificationsPanel,
  PrivacyPanel,
  ProfileAvatarPanel,
} from '../components/settings/SettingsPanels'
import { useSettings } from '../context/useSettings'
import { settingsNavSections } from '../data/settingsData'

export default function Settings() {
  const { settings, updateSection } = useSettings()
  const [activeSection, setActiveSection] = useState('account')
  const [accountDraft, setAccountDraft] = useState(settings.account)
  const [statusMessage, setStatusMessage] = useState('')
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  useEffect(() => {
    if (!statusMessage) return
    const timer = setTimeout(() => setStatusMessage(''), 4000)
    return () => clearTimeout(timer)
  }, [statusMessage])

  function notify(message) {
    setStatusMessage(message)
  }

  function handleSaveAccount() {
    updateSection('account', accountDraft)
    notify('Account details saved locally.')
  }

  function renderActivePanel() {
    switch (activeSection) {
      case 'account':
        return (
          <AccountPanel
            draft={accountDraft}
            onChangeDraft={setAccountDraft}
            onSave={handleSaveAccount}
            onPasswordClick={() =>
              notify(
                'Password changes are disabled in this frontend-only demonstration.'
              )
            }
          />
        )
      case 'avatar':
        return (
          <ProfileAvatarPanel
            identity={settings.identity}
            onUpdateIdentity={(patch) => updateSection('identity', patch)}
            onSave={() => notify('Profile & avatar preferences saved.')}
          />
        )
      case 'appearance':
        return (
          <AppearancePanel
            appearance={settings.appearance}
            onUpdateAppearance={(patch) => updateSection('appearance', patch)}
            onSave={() => notify('Appearance preferences saved locally.')}
          />
        )
      case 'notifications':
        return (
          <NotificationsPanel
            notifications={settings.notifications}
            onUpdateNotifications={(patch) =>
              updateSection('notifications', patch)
            }
            onSave={() => notify('Notification preferences saved.')}
          />
        )
      case 'privacy':
        return (
          <PrivacyPanel
            privacy={settings.privacy}
            onUpdatePrivacy={(patch) => updateSection('privacy', patch)}
            onSave={() => notify('Privacy settings saved.')}
          />
        )
      case 'collaboration':
        return (
          <CollaborationPanel
            collaboration={settings.collaboration}
            onUpdateCollaboration={(patch) =>
              updateSection('collaboration', patch)
            }
            onSave={() => notify('Collaboration preferences saved.')}
          />
        )
      case 'accessibility':
        return (
          <AccessibilityPanel
            accessibility={settings.accessibility}
            onUpdateAccessibility={(patch) =>
              updateSection('accessibility', patch)
            }
            onSave={() => notify('Accessibility preferences saved.')}
          />
        )
      case 'support':
        return (
          <HelpSupportPanel
            onSupportClick={(title) =>
              notify(
                `${title} is a static placeholder in this frontend preview.`
              )
            }
          />
        )
      default:
        return null
    }
  }

  return (
    <div className="space-y-6 pb-10">
      {/* Page header */}
      <header className="border-b border-[#E5E7EB] pb-5">
        <span className="inline-block rounded-full bg-[var(--mm-accent)] px-3 py-1 text-xs font-bold text-[var(--mm-accent-ink)]">
          Preferences
        </span>
        <h1 className="font-display mm-settings-text mt-3 text-3xl font-bold tracking-tight text-[#0F1115] sm:text-4xl">
          Settings
        </h1>
        <p className="mm-settings-subtext mt-1 text-sm font-medium text-[#4B5563] sm:text-base">
          Make MatesMake work the way you like.
        </p>
      </header>

      {/* Two-column layout: left settings nav + right active section */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4 xl:col-span-3">
          <SettingsNavigation
            sections={settingsNavSections}
            activeSection={activeSection}
            onSelectSection={setActiveSection}
            onLogoutClick={() =>
              notify(
                'Log Out is a frontend placeholder — no authentication session is active.'
              )
            }
            onDeleteClick={() => setIsDeleteModalOpen(true)}
          />
        </div>

        <div className="space-y-6 lg:col-span-8 xl:col-span-9">
          <div key={activeSection} className="animate-panel">
            {renderActivePanel()}
          </div>

          {/* Mobile Account Actions placed separately at the bottom */}
          <div className="mm-settings-card rounded-2xl border border-[#E5E7EB] bg-white p-5 lg:hidden">
            <p className="mm-settings-subtext text-xs font-bold tracking-wider text-[#6B7280] uppercase">
              Account Actions
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() =>
                  notify(
                    'Log Out is a frontend placeholder — no authentication session is active.'
                  )
                }
                className="mm-settings-muted cursor-pointer rounded-xl border border-[#D1D5DB] bg-[#F9FAFB] px-4 py-2 text-sm font-bold text-[#0F1115]"
              >
                Log Out
              </button>
              <button
                type="button"
                onClick={() => setIsDeleteModalOpen(true)}
                className="cursor-pointer rounded-xl bg-[#FEF2F2] px-4 py-2 text-sm font-bold text-[#DC2626]"
              >
                Delete Account
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Confirmation modal for Delete Account */}
      <ConfirmationModal
        isOpen={isDeleteModalOpen}
        title="Delete Account?"
        message="This is only a frontend demonstration of MatesMake. No real account exists on a server, and nothing will actually be deleted."
        confirmLabel="Got It"
        onClose={() => setIsDeleteModalOpen(false)}
      />

      {/* Friendly status notification banner */}
      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className="animate-pop fixed right-4 bottom-4 left-4 z-50 mx-auto flex max-w-sm items-center justify-between gap-3 rounded-2xl border border-[#0F1115] bg-[var(--mm-accent)] px-4 py-3 text-xs font-bold text-[var(--mm-accent-ink)] shadow-lg sm:left-auto"
        >
          <span>{statusMessage}</span>
          <button
            type="button"
            onClick={() => setStatusMessage('')}
            className="shrink-0 cursor-pointer rounded-full bg-black/10 px-2.5 py-1 text-[11px] font-bold hover:bg-black/20"
          >
            Close
          </button>
        </div>
      )}
    </div>
  )
}
