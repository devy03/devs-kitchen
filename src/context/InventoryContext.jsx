import { createContext, useContext, useEffect, useState } from 'react'
import { loadData, saveData, STORAGE_KEYS } from '../utils/storage'
import { makeId } from '../utils/id'
import { guessItemMeta, PANTRY_CATEGORIES } from '../data/keywordMap'
import { getSampleInventory } from '../data/sampleInventory'
import { parseCommand } from '../utils/nlpParser'
import { toTitleCase } from '../utils/text'

const InventoryContext = createContext(null)

function namesMatch(a, b) {
  const x = a.toLowerCase()
  const y = b.toLowerCase()
  return x.includes(y) || y.includes(x)
}

function joinNames(names) {
  if (names.length === 0) return ''
  if (names.length === 1) return names[0]
  if (names.length === 2) return `${names[0]} and ${names[1]}`
  return `${names.slice(0, -1).join(', ')}, and ${names[names.length - 1]}`
}

function round2(n) {
  return Math.round(n * 100) / 100
}

function resolveMeta(name, locationOverride) {
  const meta = guessItemMeta(name)
  if (!locationOverride || locationOverride === meta.location) return meta
  if (locationOverride === 'pantry') {
    return { location: 'pantry', category: PANTRY_CATEGORIES.includes(meta.category) ? meta.category : 'Other', shelf: null }
  }
  if (locationOverride === 'fridge') {
    return { location: 'fridge', category: meta.category, shelf: meta.shelf || 'middle' }
  }
  return { location: locationOverride, category: meta.category, shelf: null }
}

export function InventoryProvider({ children }) {
  const [inventory, setInventory] = useState(() => {
    const seeded = loadData(STORAGE_KEYS.seeded, false)
    if (!seeded) return getSampleInventory()
    return loadData(STORAGE_KEYS.inventory, [])
  })

  useEffect(() => {
    saveData(STORAGE_KEYS.inventory, inventory)
    saveData(STORAGE_KEYS.seeded, true)
  }, [inventory])

  function addItem(itemData) {
    const meta = guessItemMeta(itemData.name)
    const newItem = {
      id: makeId(),
      name: toTitleCase(itemData.name.trim()),
      quantity: itemData.quantity ?? 1,
      unit: itemData.unit ?? '',
      location: itemData.location || meta.location,
      category: itemData.category || meta.category,
      shelf: itemData.shelf !== undefined && itemData.shelf !== '' ? itemData.shelf : meta.shelf,
      expiryDate: itemData.expiryDate || null,
      addedAt: new Date().toISOString(),
    }
    setInventory((prev) => [...prev, newItem])
    return newItem
  }

  function removeItem(id) {
    setInventory((prev) => prev.filter((i) => i.id !== id))
  }

  function updateItem(id, partial) {
    setInventory((prev) => prev.map((i) => (i.id === id ? { ...i, ...partial } : i)))
  }

  /** Parses a free-text command and applies it, returning a friendly summary string. */
  function processCommand(text) {
    const parsed = parseCommand(text)
    if (!parsed.items.length) {
      return "Hmm, I couldn't find any items in that. Try \"Add milk and eggs\" or \"Remove paneer\"."
    }

    if (parsed.intent === 'add') {
      const next = [...inventory]
      const names = []
      for (const item of parsed.items) {
        const meta = resolveMeta(item.name, parsed.locationOverride)
        const idx = next.findIndex((inv) => namesMatch(inv.name, item.name))
        const display = toTitleCase(item.name)
        if (idx >= 0) {
          next[idx] = { ...next[idx], quantity: round2(next[idx].quantity + (item.quantity || 1)) }
        } else {
          next.push({
            id: makeId(),
            name: display,
            quantity: item.quantity || 1,
            unit: 'pcs',
            location: meta.location,
            category: meta.category,
            shelf: meta.shelf,
            expiryDate: null,
            addedAt: new Date().toISOString(),
          })
        }
        names.push(display)
      }
      setInventory(next)
      return `Added ${joinNames(names)} to your kitchen! 🧺`
    }

    if (parsed.intent === 'remove') {
      const next = [...inventory]
      const removed = []
      const notFound = []
      for (const item of parsed.items) {
        const idx = next.findIndex((inv) => namesMatch(inv.name, item.name))
        if (idx >= 0) {
          removed.push(next[idx].name)
          next.splice(idx, 1)
        } else {
          notFound.push(item.name)
        }
      }
      setInventory(next)
      if (removed.length === 0) return `Couldn't find ${joinNames(notFound)} in your kitchen.`
      let msg = `Removed ${joinNames(removed)} from your kitchen.`
      if (notFound.length) msg += ` (Couldn't find ${joinNames(notFound)}.)`
      return msg
    }

    if (parsed.intent === 'adjust') {
      const next = [...inventory]
      const adjusted = []
      const notFound = []
      for (const item of parsed.items) {
        const idx = next.findIndex((inv) => namesMatch(inv.name, item.name))
        if (idx < 0) {
          notFound.push(item.name)
          continue
        }
        const current = next[idx]
        let newQty
        if (item.fraction) {
          newQty = round2(current.quantity * (1 - item.fraction))
        } else if (item.quantity) {
          newQty = round2(current.quantity - item.quantity)
        } else {
          newQty = round2(current.quantity - 1)
        }
        if (newQty <= 0) {
          next.splice(idx, 1)
          adjusted.push(`used up ${current.name}`)
        } else {
          next[idx] = { ...current, quantity: newQty }
          adjusted.push(current.name)
        }
      }
      setInventory(next)
      if (adjusted.length === 0) return `Couldn't find ${joinNames(notFound)} in your kitchen.`
      let msg = `Updated ${joinNames(adjusted)}.`
      if (notFound.length) msg += ` (Couldn't find ${joinNames(notFound)}.)`
      return msg
    }

    return 'Not sure what you meant — try "Add ..." or "Remove ...".'
  }

  /** Reduces/removes ingredients used by a recipe once it's marked as cooked. */
  function reduceForRecipe(matchResult) {
    const next = [...inventory]
    for (const ing of matchResult.have) {
      const idx = next.findIndex((inv) => inv.id === ing.matchedItem.id)
      if (idx < 0) continue
      const useQty = typeof ing.qty === 'number' && ing.qty > 0 ? ing.qty : 1
      const newQty = round2(next[idx].quantity - useQty)
      if (newQty <= 0) {
        next.splice(idx, 1)
      } else {
        next[idx] = { ...next[idx], quantity: newQty }
      }
    }
    setInventory(next)
  }

  const fridgeItems = inventory.filter((i) => i.location === 'fridge')
  const pantryItems = inventory.filter((i) => i.location === 'pantry')
  const otherItems = inventory.filter((i) => i.location !== 'fridge' && i.location !== 'pantry')

  return (
    <InventoryContext.Provider
      value={{
        inventory,
        fridgeItems,
        pantryItems,
        otherItems,
        addItem,
        removeItem,
        updateItem,
        processCommand,
        reduceForRecipe,
      }}
    >
      {children}
    </InventoryContext.Provider>
  )
}

export function useInventory() {
  const ctx = useContext(InventoryContext)
  if (!ctx) throw new Error('useInventory must be used within InventoryProvider')
  return ctx
}

// TODO(firebase): once auth is added, swap the useState initializer to hydrate
// from a Firestore snapshot listener and move addItem/removeItem/updateItem to
// write through the same abstraction used in utils/storage.js.
