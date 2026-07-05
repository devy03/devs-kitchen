import { makeId } from '../utils/id'

// Demo "today" the sample expiry dates are anchored to. Swap for
// `new Date()` if you want the seed data to always feel fresh.
const TODAY = new Date('2026-07-04')

function daysFromToday(days) {
  const d = new Date(TODAY)
  d.setDate(d.getDate() + days)
  return d.toISOString().slice(0, 10)
}

function item(overrides) {
  return {
    id: makeId(),
    quantity: 1,
    unit: 'pcs',
    expiryDate: null,
    shelf: null,
    addedAt: TODAY.toISOString(),
    ...overrides,
  }
}

export const SAMPLE_FRIDGE_ITEMS = [
  item({ name: 'Paneer', quantity: 1, unit: 'block', location: 'fridge', category: 'Dairy', shelf: 'top', expiryDate: daysFromToday(6) }),
  item({ name: 'Bell Pepper', quantity: 3, unit: 'pcs', location: 'fridge', category: 'Vegetables', shelf: 'middle', expiryDate: daysFromToday(8) }),
  item({ name: 'Onion', quantity: 4, unit: 'pcs', location: 'fridge', category: 'Vegetables', shelf: 'middle', expiryDate: null }),
  item({ name: 'Yogurt', quantity: 1, unit: 'tub', location: 'fridge', category: 'Dairy', shelf: 'top', expiryDate: daysFromToday(4) }),
  item({ name: 'Tomato', quantity: 5, unit: 'pcs', location: 'fridge', category: 'Vegetables', shelf: 'middle', expiryDate: daysFromToday(2) }),
  item({ name: 'Cheese', quantity: 1, unit: 'pack', location: 'fridge', category: 'Dairy', shelf: 'top', expiryDate: daysFromToday(21) }),
  item({ name: 'Milk', quantity: 1, unit: 'gallon', location: 'fridge', category: 'Dairy', shelf: 'top', expiryDate: daysFromToday(3) }),
]

export const SAMPLE_PANTRY_ITEMS = [
  item({ name: 'Rice', quantity: 5, unit: 'lb', location: 'pantry', category: 'Grains' }),
  item({ name: 'Pasta', quantity: 1, unit: 'box', location: 'pantry', category: 'Grains' }),
  item({ name: 'Chana Dal', quantity: 1, unit: 'bag', location: 'pantry', category: 'Lentils & Beans' }),
  item({ name: 'Rajma', quantity: 1, unit: 'bag', location: 'pantry', category: 'Lentils & Beans' }),
  item({ name: 'Tikka Masala Sauce', quantity: 1, unit: 'jar', location: 'pantry', category: 'Canned & Jarred' }),
  item({ name: 'Garam Masala', quantity: 1, unit: 'bottle', location: 'pantry', category: 'Spices' }),
  item({ name: 'Turmeric', quantity: 1, unit: 'bottle', location: 'pantry', category: 'Spices' }),
  item({ name: 'Red Chili Powder', quantity: 1, unit: 'bottle', location: 'pantry', category: 'Spices' }),
  item({ name: 'Flour', quantity: 1, unit: 'bag', location: 'pantry', category: 'Baking' }),
  item({ name: 'Bread', quantity: 1, unit: 'loaf', location: 'pantry', category: 'Grains', expiryDate: daysFromToday(5) }),
]

export function getSampleInventory() {
  return [...SAMPLE_FRIDGE_ITEMS, ...SAMPLE_PANTRY_ITEMS]
}
