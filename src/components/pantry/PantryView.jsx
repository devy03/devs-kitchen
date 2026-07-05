import { useMemo, useState } from 'react'
import { ArrowLeft, Plus } from 'lucide-react'
import { useInventory } from '../../context/InventoryContext'
import { useToast } from '../../context/ToastContext'
import { PANTRY_CATEGORIES } from '../../data/keywordMap'
import ItemSection from '../common/ItemSection'
import AddItemModal from '../common/AddItemModal'

export default function PantryView({ onNavigate }) {
  const { pantryItems, otherItems, removeItem } = useInventory()
  const { showToast } = useToast()
  const [showAddModal, setShowAddModal] = useState(false)

  const itemsByCategory = useMemo(() => {
    const grouped = {}
    for (const cat of PANTRY_CATEGORIES) grouped[cat] = []
    for (const item of pantryItems) {
      if (!grouped[item.category]) grouped[item.category] = []
      grouped[item.category].push(item)
    }
    return grouped
  }, [pantryItems])

  function handleRemove(id, location = 'pantry') {
    const source = location === 'pantry' ? pantryItems : otherItems
    const item = source.find((i) => i.id === id)
    removeItem(id)
    if (item) showToast(`Removed ${item.name} from the ${item.location}.`, 'info')
  }

  const categoriesToShow = Object.keys(itemsByCategory).filter(
    (cat) => itemsByCategory[cat].length > 0 || PANTRY_CATEGORIES.includes(cat),
  )

  return (
    <div className="mx-auto max-w-5xl px-4 pb-40 pt-6 sm:px-6">
      <div className="mb-6 flex items-center justify-between">
        <button onClick={() => onNavigate('kitchen')} className="btn-ghost">
          <ArrowLeft size={18} />
          Kitchen
        </button>
        <button onClick={() => setShowAddModal(true)} className="btn-primary">
          <Plus size={18} />
          Add Item
        </button>
      </div>

      <div
        className="relative mb-10 flex min-h-[10rem] items-end overflow-hidden rounded-cozy-lg bg-cover bg-center p-6 shadow-lifted ring-1 ring-white/[0.06] sm:min-h-[13rem] sm:p-8"
        style={{ backgroundImage: 'url(/kitchen-assets/pantry_open.png)', backgroundPosition: '50% 30%' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative">
          <h1 className="font-display text-3xl font-bold text-white">Pantry Shelves</h1>
          <p className="mt-1 text-white/85">Grains, spices, and everything shelf-stable.</p>
        </div>
      </div>

      {categoriesToShow.map((cat) => (
        <ItemSection
          key={cat}
          title={cat}
          items={itemsByCategory[cat]}
          onRemove={handleRemove}
          emptyText={`No ${cat.toLowerCase()} yet — add something!`}
        />
      ))}

      {otherItems.length > 0 && (
        <ItemSection
          title="Counter & Freezer"
          hint="Everything else"
          items={otherItems}
          onRemove={(id) => handleRemove(id, 'other')}
        />
      )}

      <AddItemModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} defaultLocation="pantry" />
    </div>
  )
}
