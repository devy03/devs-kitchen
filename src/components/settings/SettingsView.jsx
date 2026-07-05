import { ArrowLeft, Settings as SettingsIcon } from 'lucide-react'
import { useSettings } from '../../context/SettingsContext'

const DIETARY_OPTIONS = [
  { value: 'none', label: 'No preference' },
  { value: 'vegetarian', label: 'Vegetarian' },
  { value: 'vegan', label: 'Vegan' },
]

const COOKING_METHODS = ['stove', 'oven', 'air fryer', 'grill']

function Toggle({ checked, onChange, label, hint }) {
  return (
    <button
      onClick={() => onChange(!checked)}
      className="flex w-full items-center justify-between rounded-2xl border border-white/[0.06] bg-cream-50/70 px-4 py-3 text-left transition hover:bg-cream-50"
    >
      <div>
        <p className="font-semibold text-cocoa-800">{label}</p>
        {hint && <p className="text-xs text-cocoa-500">{hint}</p>}
      </div>
      <span
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? 'bg-terracotta-500' : 'bg-cocoa-200'}`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-softer transition-transform ${
            checked ? 'translate-x-5' : 'translate-x-0.5'
          }`}
        />
      </span>
    </button>
  )
}

export default function SettingsView({ onNavigate }) {
  const { settings, updateSettings, toggleCookingMethod } = useSettings()

  return (
    <div className="mx-auto max-w-2xl px-4 pb-40 pt-6 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <button onClick={() => onNavigate('kitchen')} className="btn-ghost">
          <ArrowLeft size={18} />
          Kitchen
        </button>
      </div>

      <div className="mb-8 rounded-cozy-lg bg-gradient-to-b from-cocoa-100 to-cream-100 p-6 shadow-soft ring-1 ring-white/[0.06] sm:p-8">
        <h1 className="flex items-center gap-2 font-display text-3xl font-bold text-cocoa-800">
          <SettingsIcon size={30} />
          Settings
        </h1>
        <p className="mt-1 text-cocoa-600">Tune how Dev's Kitchen assumes staples and matches recipes.</p>
      </div>

      <section className="mb-8">
        <h3 className="mb-3 font-display text-lg font-semibold text-cocoa-800">Assumed Staples</h3>
        <div className="flex flex-col gap-2">
          <Toggle
            checked={settings.commonStaples}
            onChange={(v) => updateSettings({ commonStaples: v })}
            label="Common staples"
            hint="Salt, oil, sugar, garlic, ginger, rice, flour…"
          />
          <Toggle
            checked={settings.indianStaples}
            onChange={(v) => updateSettings({ indianStaples: v })}
            label="Indian staples"
            hint="Turmeric, garam masala, cumin, coriander powder…"
          />
        </div>
      </section>

      <section className="mb-8">
        <h3 className="mb-3 font-display text-lg font-semibold text-cocoa-800">Dietary Preference</h3>
        <div className="grid grid-cols-3 gap-2">
          {DIETARY_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              onClick={() => updateSettings({ dietaryPreference: opt.value })}
              className={`rounded-2xl px-3 py-2.5 text-sm font-semibold transition ${
                settings.dietaryPreference === opt.value
                  ? 'bg-terracotta-500 text-white shadow-soft'
                  : 'border border-white/[0.06] bg-cream-50/70 text-cocoa-500 hover:bg-cream-50 hover:text-cocoa-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </section>

      <section className="mb-8">
        <h3 className="mb-3 font-display text-lg font-semibold text-cocoa-800">Cooking Methods Available</h3>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {COOKING_METHODS.map((method) => {
            const active = settings.cookingMethods.includes(method)
            return (
              <button
                key={method}
                onClick={() => toggleCookingMethod(method)}
                className={`rounded-2xl px-3 py-2.5 text-sm font-semibold capitalize transition ${
                  active ? 'bg-sage-500 text-white shadow-soft' : 'border border-white/[0.06] bg-cream-50/70 text-cocoa-500 hover:bg-cream-50 hover:text-cocoa-700'
                }`}
              >
                {method}
              </button>
            )
          })}
        </div>
      </section>

      <section className="mb-8">
        <h3 className="mb-3 font-display text-lg font-semibold text-cocoa-800">Max Cook Time</h3>
        <div className="card-cozy p-4">
          <div className="mb-2 flex items-center justify-between text-sm font-semibold text-cocoa-600">
            <span>Up to</span>
            <span className="text-terracotta-500">{settings.maxCookTime} min</span>
          </div>
          <input
            type="range"
            min="10"
            max="90"
            step="5"
            value={settings.maxCookTime}
            onChange={(e) => updateSettings({ maxCookTime: Number(e.target.value) })}
            className="w-full accent-terracotta-500"
          />
        </div>
      </section>
    </div>
  )
}
