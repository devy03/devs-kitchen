import { useState } from 'react'
import Modal from './Modal'
import { useInventory } from '../../context/InventoryContext'
import { useToast } from '../../context/ToastContext'
import { guessItemMeta, FRIDGE_SHELVES, PANTRY_CATEGORIES } from '../../data/keywordMap'

const ALL_CATEGORIES = [
  'Dairy',
  'Leftovers',
  'Vegetables',
  'Fruits & Drinks',
  'Sauces & Condiments',
  ...PANTRY_CATEGORIES,
]
const UNIQUE_CATEGORIES = [...new Set(ALL_CATEGORIES)]

const LOCATIONS = [
  { value: 'fridge', label: 'Fridge' },
  { value: 'freezer', label: 'Freezer' },
  { value: 'pantry', label: 'Pantry' },
  { value: 'counter', label: 'Counter' },
]

const emptyForm = {
  name: '',
  quantity: 1,
  unit: '',
  location: 'fridge',
  category: 'auto',
  shelf: 'auto',
  expiryDate: '',
}

export default function AddItemModal({ isOpen, onClose, defaultLocation = 'fridge' }) {
  const { addItem } = useInventory()
  const { showToast } = useToast()
  const [form, setForm] = useState({ ...emptyForm, location: defaultLocation })

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function handleClose() {
    setForm({ ...emptyForm, location: defaultLocation })
    onClose()
  }

  function handleSubmit(e) {
    e.preventDefault()
    const name = form.name.trim()
    if (!name) return

    const meta = guessItemMeta(name)
    const category = form.category === 'auto' ? meta.category : form.category
    const shelf = form.location === 'fridge' ? (form.shelf === 'auto' ? meta.shelf : form.shelf) : null

    addItem({
      name,
      quantity: Number(form.quantity) || 1,
      unit: form.unit.trim(),
      location: form.location,
      category,
      shelf,
      expiryDate: form.expiryDate || null,
    })

    showToast(`Added ${name} to your ${form.location}! 🎉`)
    handleClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Add an item">
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label className="label-cozy" htmlFor="item-name">Item name</label>
          <input
            id="item-name"
            className="input-cozy"
            placeholder="e.g. Paneer"
            value={form.name}
            onChange={(e) => update('name', e.target.value)}
            autoFocus
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label-cozy" htmlFor="item-qty">Quantity</label>
            <input
              id="item-qty"
              type="number"
              min="0"
              step="0.5"
              className="input-cozy"
              value={form.quantity}
              onChange={(e) => update('quantity', e.target.value)}
            />
          </div>
          <div>
            <label className="label-cozy" htmlFor="item-unit">Unit</label>
            <input
              id="item-unit"
              className="input-cozy"
              placeholder="e.g. pcs, lb, jar"
              value={form.unit}
              onChange={(e) => update('unit', e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label-cozy" htmlFor="item-location">Location</label>
            <select
              id="item-location"
              className="input-cozy"
              value={form.location}
              onChange={(e) => update('location', e.target.value)}
            >
              {LOCATIONS.map((loc) => (
                <option key={loc.value} value={loc.value}>{loc.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label-cozy" htmlFor="item-category">Category</label>
            <select
              id="item-category"
              className="input-cozy"
              value={form.category}
              onChange={(e) => update('category', e.target.value)}
            >
              <option value="auto">Auto-detect</option>
              {UNIQUE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {form.location === 'fridge' && (
            <div>
              <label className="label-cozy" htmlFor="item-shelf">Shelf</label>
              <select
                id="item-shelf"
                className="input-cozy"
                value={form.shelf}
                onChange={(e) => update('shelf', e.target.value)}
              >
                <option value="auto">Auto-detect</option>
                {FRIDGE_SHELVES.map((s) => (
                  <option key={s.id} value={s.id}>{s.label}</option>
                ))}
              </select>
            </div>
          )}
          <div className={form.location === 'fridge' ? '' : 'col-span-2'}>
            <label className="label-cozy" htmlFor="item-expiry">Expiry date (optional)</label>
            <input
              id="item-expiry"
              type="date"
              className="input-cozy"
              value={form.expiryDate}
              onChange={(e) => update('expiryDate', e.target.value)}
            />
          </div>
        </div>

        <div className="mt-2 flex justify-end gap-2">
          <button type="button" onClick={handleClose} className="btn-secondary">Cancel</button>
          <button type="submit" className="btn-primary">Save item</button>
        </div>
      </form>
    </Modal>
  )
}
