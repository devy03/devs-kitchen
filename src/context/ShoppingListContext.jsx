import { createContext, useContext, useEffect, useState } from 'react'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage'
import { makeId } from '../utils/id'

const ShoppingListContext = createContext(null)

export function ShoppingListProvider({ children }) {
  const [items, setItems] = useState(() => loadData(STORAGE_KEYS.shoppingList, []))

  useEffect(() => {
    saveData(STORAGE_KEYS.shoppingList, items)
  }, [items])

  function addItem(name, quantity = 1, unit = '') {
    const trimmed = name.trim()
    if (!trimmed) return
    setItems((prev) => {
      const exists = prev.some((i) => i.name.toLowerCase() === trimmed.toLowerCase() && !i.checked)
      if (exists) return prev
      return [...prev, { id: makeId(), name: trimmed, quantity, unit, checked: false }]
    })
  }

  function addMissingIngredients(ingredients) {
    setItems((prev) => {
      const existingNames = new Set(prev.filter((i) => !i.checked).map((i) => i.name.toLowerCase()))
      const additions = ingredients
        .filter((ing) => !existingNames.has(ing.name.toLowerCase()))
        .map((ing) => ({ id: makeId(), name: ing.name, quantity: ing.qty || '', unit: ing.unit || '', checked: false }))
      return [...prev, ...additions]
    })
  }

  function toggleChecked(id) {
    setItems((prev) => prev.map((i) => (i.id === id ? { ...i, checked: !i.checked } : i)))
  }

  function removeItem(id) {
    setItems((prev) => prev.filter((i) => i.id !== id))
  }

  function removeItems(ids) {
    const idSet = new Set(ids)
    setItems((prev) => prev.filter((i) => !idSet.has(i.id)))
  }

  const checkedItems = items.filter((i) => i.checked)

  return (
    <ShoppingListContext.Provider
      value={{ items, checkedItems, addItem, addMissingIngredients, toggleChecked, removeItem, removeItems }}
    >
      {children}
    </ShoppingListContext.Provider>
  )
}

export function useShoppingList() {
  const ctx = useContext(ShoppingListContext)
  if (!ctx) throw new Error('useShoppingList must be used within ShoppingListProvider')
  return ctx
}
