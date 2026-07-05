import { useMemo, useState } from 'react'
import { ArrowLeft, Plus } from 'lucide-react'
import { useInventory } from '../../context/InventoryContext'
import { useToast } from '../../context/ToastContext'
import { FRIDGE_SHELVES } from '../../data/keywordMap'
import ItemSection from '../common/ItemSection'
import AddItemModal from '../common/AddItemModal'

export default function FridgeView({ onNavigate }) {
  const { fridgeItems, removeItem } = useInventory()
  const { showToast } = useToast()
  const [showAddModal, setShowAddModal] = useState(false)

  const itemsByShelf = useMemo(() => {
    const grouped = {}
    for (const shelf of FRIDGE_SHELVES) grouped[shelf.id] = []
    for (const item of fridgeItems) {
      if (grouped[item.shelf]) grouped[item.shelf].push(item)
      else grouped.top.push(item)
    }
    return grouped
  }, [fridgeItems])

  function handleRemove(id) {
    const item = fridgeItems.find((i) => i.id === id)
    removeItem(id)
    if (item) showToast(`Removed ${item.name} from the fridge.`, 'info')
  }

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
        style={{ backgroundImage: 'url(/kitchen-assets/fridge_open.png)', backgroundPosition: '50% 25%' }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
        <div className="relative">
          <h1 className="font-display text-3xl font-bold text-white">The Fridge</h1>
          <p className="mt-1 text-white/85">Cold, crisp, and ready to cook with.</p>
        </div>
      </div>

      {FRIDGE_SHELVES.map((shelf) => (
        <ItemSection
          key={shelf.id}
          title={shelf.label}
          hint={shelf.hint}
          items={itemsByShelf[shelf.id]}
          onRemove={handleRemove}
          emptyText={`No ${shelf.hint.toLowerCase()} yet — add something!`}
        />
      ))}

      <AddItemModal isOpen={showAddModal} onClose={() => setShowAddModal(false)} defaultLocation="fridge" />
    </div>
  )
}
