import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ShoppingCart, Plus, Trash2, Refrigerator, Package } from 'lucide-react'
import { useShoppingList } from '../../context/ShoppingListContext'
import { useInventory } from '../../context/InventoryContext'
import { useToast } from '../../context/ToastContext'

export default function ShoppingListView({ onNavigate }) {
  const { items, checkedItems, addItem, toggleChecked, removeItem, removeItems } = useShoppingList()
  const { addItem: addInventoryItem } = useInventory()
  const { showToast } = useToast()
  const [text, setText] = useState('')

  function handleAdd(e) {
    e.preventDefault()
    if (!text.trim()) return
    addItem(text.trim())
    setText('')
  }

  function handleMove(location) {
    if (checkedItems.length === 0) return
    for (const item of checkedItems) {
      addInventoryItem({ name: item.name, quantity: item.quantity || 1, unit: item.unit || '', location })
    }
    removeItems(checkedItems.map((i) => i.id))
    showToast(`Moved ${checkedItems.length} item${checkedItems.length === 1 ? '' : 's'} to the ${location}. 🎉`)
  }

  return (
    <div className="mx-auto max-w-3xl px-4 pb-40 pt-6 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <button onClick={() => onNavigate('kitchen')} className="btn-ghost">
          <ArrowLeft size={18} />
          Kitchen
        </button>
      </div>

      <div className="mb-8 rounded-cozy-lg bg-gradient-to-b from-terracotta-100 to-cream-100 p-6 shadow-soft ring-1 ring-white/[0.06] sm:p-8">
        <h1 className="flex items-center gap-2 font-display text-3xl font-bold text-cocoa-800">
          <ShoppingCart size={30} />
          Shopping List
        </h1>
        <p className="mt-1 text-cocoa-600">Missing ingredients land here — check them off once you've shopped.</p>
      </div>

      <form onSubmit={handleAdd} className="mb-5 flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add an item to your list…"
          className="input-cozy"
        />
        <button type="submit" className="btn-primary shrink-0">
          <Plus size={18} />
          Add
        </button>
      </form>

      {items.length === 0 ? (
        <div className="rounded-cozy border border-dashed border-white/10 bg-cream-50/40 p-8 text-center text-cocoa-400">
          Your shopping list is empty. Add items manually or from a recipe's missing ingredients.
        </div>
      ) : (
        <ul className="mb-6 flex flex-col gap-2">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.li
                layout
                key={item.id}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12, transition: { duration: 0.15 } }}
                className="card-cozy flex items-center gap-3 px-4 py-3"
              >
                <button
                  onClick={() => toggleChecked(item.id)}
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition ${
                    item.checked ? 'border-sage-500 bg-sage-500 text-white' : 'border-cocoa-300'
                  }`}
                  aria-label={item.checked ? 'Uncheck' : 'Check off'}
                >
                  {item.checked && '✓'}
                </button>
                <div className={`min-w-0 flex-1 ${item.checked ? 'text-cocoa-400 line-through' : 'text-cocoa-800'}`}>
                  <span className="capitalize font-semibold">{item.name}</span>
                  {(item.quantity || item.unit) && (
                    <span className="ml-2 text-xs text-cocoa-400">
                      {item.quantity} {item.unit}
                    </span>
                  )}
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="shrink-0 rounded-full p-1.5 text-cocoa-400 hover:bg-tomato-100 hover:text-tomato-400 active:scale-90"
                  aria-label={`Remove ${item.name}`}
                >
                  <Trash2 size={15} />
                </button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
      )}

      {checkedItems.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="card-cozy flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <p className="text-sm font-semibold text-cocoa-700">
            {checkedItems.length} item{checkedItems.length === 1 ? '' : 's'} checked — move them into your kitchen?
          </p>
          <div className="flex gap-2">
            <button onClick={() => handleMove('fridge')} className="btn-secondary">
              <Refrigerator size={16} />
              To Fridge
            </button>
            <button onClick={() => handleMove('pantry')} className="btn-secondary">
              <Package size={16} />
              To Pantry
            </button>
          </div>
        </motion.div>
      )}
    </div>
  )
}
