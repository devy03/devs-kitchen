import { useMemo, useState } from 'react'
import { ArrowLeft, ChefHat } from 'lucide-react'
import { useInventory } from '../../context/InventoryContext'
import { useSettings } from '../../context/SettingsContext'
import { RECIPES } from '../../data/recipes'
import { matchAllRecipes } from '../../utils/recipeMatcher'
import RecipeCard from './RecipeCard'
import RecipeDetailModal from './RecipeDetailModal'

export default function RecipesView({ onNavigate }) {
  const { inventory } = useInventory()
  const { settings } = useSettings()
  const [selected, setSelected] = useState(null)

  const matches = useMemo(
    () => matchAllRecipes(RECIPES, inventory, settings),
    [inventory, settings],
  )

  return (
    <div className="mx-auto max-w-5xl px-4 pb-40 pt-6 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <button onClick={() => onNavigate('kitchen')} className="btn-ghost">
          <ArrowLeft size={18} />
          Kitchen
        </button>
      </div>

      <div className="mb-8 rounded-cozy-lg bg-gradient-to-b from-sage-100 to-cream-100 p-6 shadow-soft ring-1 ring-white/[0.06] sm:p-8">
        <h1 className="flex items-center gap-2 font-display text-3xl font-bold text-cocoa-800">
          <ChefHat size={30} />
          What can I cook?
        </h1>
        <p className="mt-1 text-cocoa-600">
          Ranked by what's already in your kitchen — best matches first.
        </p>
      </div>

      {matches.length === 0 ? (
        <div className="rounded-cozy border border-dashed border-white/10 bg-cream-50/40 p-8 text-center text-cocoa-400">
          No recipes match your current settings. Try loosening your dietary or cook-time filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((m, idx) => (
            <RecipeCard key={m.recipe.id} matchResult={m} onView={setSelected} delay={idx * 0.04} />
          ))}
        </div>
      )}

      <RecipeDetailModal
        key={selected?.recipe.id}
        matchResult={selected}
        onClose={() => setSelected(null)}
      />
    </div>
  )
}
