import { useEffect, useState } from 'react'
import { defaultSettings } from '../data/settingsData'
import { SettingsContext } from './useSettings'

const STORAGE_KEY = 'matesmake_settings_v1'
const LEGACY_STORAGE_KEY = 'makemates_settings_v1'

// Safely load saved preferences from localStorage and merge with defaults
function loadStoredSettings() {
  if (typeof window === 'undefined') return defaultSettings
  try {
    const raw =
      window.localStorage.getItem(STORAGE_KEY) ||
      window.localStorage.getItem(LEGACY_STORAGE_KEY)
    if (!raw) return defaultSettings
    const parsed = JSON.parse(raw)
    return {
      ...defaultSettings,
      ...parsed,
      account: { ...defaultSettings.account, ...parsed.account },
      identity: { ...defaultSettings.identity, ...parsed.identity },
      appearance: { ...defaultSettings.appearance, ...parsed.appearance },
      notifications: { ...defaultSettings.notifications, ...parsed.notifications },
      privacy: { ...defaultSettings.privacy, ...parsed.privacy },
      collaboration: { ...defaultSettings.collaboration, ...parsed.collaboration },
      accessibility: { ...defaultSettings.accessibility, ...parsed.accessibility },
    }
  } catch {
    return defaultSettings
  }
}

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(loadStoredSettings)

  // Save settings to localStorage and apply active theme/font/accessibility flags to <html>
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(settings))
    } catch {
      // Ignore storage quota errors in private browsing
    }

    const root = document.documentElement
    const { theme, accent, font, fontSize } = settings.appearance
    const { reduceAnimations, largerText, highContrast, clearFocus } =
      settings.accessibility

    function applyThemeAttributes() {
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
      const resolvedTheme =
        theme === 'system' ? (prefersDark ? 'dark' : 'light') : theme
      root.setAttribute('data-theme', resolvedTheme)
    }

    applyThemeAttributes()
    root.setAttribute('data-accent', accent)
    root.setAttribute('data-font', font)
    root.setAttribute('data-text-size', fontSize)
    root.setAttribute('data-larger-text', String(largerText))
    root.setAttribute('data-reduce-motion', String(reduceAnimations))
    root.setAttribute('data-high-contrast', String(highContrast))
    root.setAttribute('data-focus-ring', String(clearFocus))

    // Listen to OS theme changes when System Default is active
    if (theme === 'system') {
      const media = window.matchMedia('(prefers-color-scheme: dark)')
      media.addEventListener('change', applyThemeAttributes)
      return () => media.removeEventListener('change', applyThemeAttributes)
    }
  }, [settings])

  function updateSection(sectionKey, updater) {
    setSettings((prev) => ({
      ...prev,
      [sectionKey]:
        typeof updater === 'function'
          ? updater(prev[sectionKey])
          : { ...prev[sectionKey], ...updater },
    }))
  }

  return (
    <SettingsContext.Provider value={{ settings, updateSection }}>
      {children}
    </SettingsContext.Provider>
  )
}
