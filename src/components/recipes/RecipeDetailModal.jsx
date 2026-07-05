import { useState } from 'react'
import { Clock, ChefHat, ShoppingCart, CheckCheck } from 'lucide-react'
import Modal from '../common/Modal'
import { useInventory } from '../../context/InventoryContext'
import { useShoppingList } from '../../context/ShoppingListContext'
import { useToast } from '../../context/ToastContext'

function IngredientGroup({ title, colorClass, items, render }) {
  if (items.length === 0) return null
  return (
    <div>
      <h4 className={`mb-1.5 text-xs font-bold uppercase tracking-wide ${colorClass}`}>{title}</h4>
      <ul className="flex flex-col gap-1">
        {items.map((item, idx) => (
          <li key={idx} className="flex items-center justify-between rounded-xl border border-white/[0.06] bg-cream-200/60 px-3 py-2 text-sm text-cocoa-700">
            <span className="capitalize">{item.name}</span>
            {(item.qty || item.unit) && (
              <span className="text-xs text-cocoa-400">
                {item.qty} {item.unit}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function RecipeDetailModal({ matchResult, onClose }) {
  const { reduceForRecipe } = useInventory()
  const { addMissingIngredients } = useShoppingList()
  const { showToast } = useToast()
  const [addedToList, setAddedToList] = useState(false)
  const [cooked, setCooked] = useState(false)

  if (!matchResult) return null
  const { recipe, have, assumed, missing } = matchResult

  function handleAddMissing() {
    addMissingIngredients(missing)
    setAddedToList(true)
    showToast(`Added ${missing.length} missing item${missing.length === 1 ? '' : 's'} to your shopping list. 🛒`)
  }

  function handleCooked() {
    reduceForRecipe(matchResult)
    setCooked(true)
    showToast(`Nice! ${recipe.name} is on the table. Inventory updated. 🍽️`)
    setTimeout(onClose, 900)
  }

  return (
    <Modal isOpen={!!matchResult} onClose={onClose} title={recipe.name} maxWidth="max-w-2xl">
      <div className="flex flex-wrap items-center gap-3 text-sm text-cocoa-500">
        <span className="inline-flex items-center gap-1"><Clock size={14} /> {recipe.cookTime} min</span>
        <span className="inline-flex items-center gap-1"><ChefHat size={14} /> {recipe.difficulty}</span>
        <span className="capitalize">{recipe.method}</span>
        <span>{recipe.cuisine}</span>
      </div>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {recipe.tags.map((tag) => (
          <span key={tag} className="tag-pill">{tag}</span>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <IngredientGroup title="You have" colorClass="text-sage-300" items={have} />
        <IngredientGroup title="Assumed staples" colorClass="text-cocoa-400" items={assumed} />
        <IngredientGroup title="Missing" colorClass="text-tomato-400" items={missing} />
      </div>

      <div className="mt-6">
        <h4 className="mb-2 text-xs font-bold uppercase tracking-wide text-cocoa-500">Steps</h4>
        <ol className="flex flex-col gap-2">
          {recipe.steps.map((step, idx) => (
            <li key={idx} className="flex gap-3 rounded-xl border border-white/[0.06] bg-cream-200/60 p-3 text-sm text-cocoa-700">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-terracotta-500 text-xs font-bold text-white">
                {idx + 1}
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row">
        <button
          onClick={handleAddMissing}
          disabled={missing.length === 0 || addedToList}
          className="btn-secondary flex-1"
        >
          <ShoppingCart size={16} />
          {addedToList ? 'Added to shopping list' : `Add ${missing.length} missing to shopping list`}
        </button>
        <button onClick={handleCooked} disabled={cooked} className="btn-primary flex-1">
          <CheckCheck size={16} />
          {cooked ? 'Cooked!' : 'Mark as cooked'}
        </button>
      </div>
    </Modal>
  )
}
