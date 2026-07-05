import { createContext, useContext, useEffect, useState } from 'react'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage'

const DEFAULT_SETTINGS = {
  commonStaples: true,
  indianStaples: true,
  dietaryPreference: 'none', // 'none' | 'vegetarian' | 'vegan'
  cookingMethods: ['stove', 'oven', 'air fryer', 'grill'],
  maxCookTime: 60,
}

const SettingsContext = createContext(null)

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(() => ({
    ...DEFAULT_SETTINGS,
    ...loadData(STORAGE_KEYS.settings, {}),
  }))

  useEffect(() => {
    saveData(STORAGE_KEYS.settings, settings)
  }, [settings])

  function updateSettings(partial) {
    setSettings((prev) => ({ ...prev, ...partial }))
  }

  function toggleCookingMethod(method) {
    setSettings((prev) => {
      const has = prev.cookingMethods.includes(method)
      return {
        ...prev,
        cookingMethods: has
          ? prev.cookingMethods.filter((m) => m !== method)
          : [...prev.cookingMethods, method],
      }
    })
  }

  return (
    <SettingsContext.Provider value={{ settings, updateSettings, toggleCookingMethod }}>
      {children}
    </SettingsContext.Provider>
  )
}

export function useSettings() {
  const ctx = useContext(SettingsContext)
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider')
  return ctx
}
