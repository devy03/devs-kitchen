// Ordered list of rules used to guess an item's location/category/shelf
// from its name. Checked top-to-bottom; first match wins, so more specific
// multi-word phrases are listed before generic single-word catch-alls.
export const KEYWORD_RULES = [
  // --- Fridge: door shelf (opened condiments/sauces) ---
  { keywords: ['ketchup', 'mayo', 'mayonnaise', 'mustard', 'pickle', 'relish', 'hot sauce', 'soy sauce'], location: 'fridge', category: 'Sauces & Condiments', shelf: 'door' },

  // --- Fridge: top shelf (dairy & leftovers) ---
  { keywords: ['paneer', 'milk', 'yogurt', 'yoghurt', 'curd', 'cheese', 'butter', 'ghee', 'cream', 'egg'], location: 'fridge', category: 'Dairy', shelf: 'top' },
  { keywords: ['leftover'], location: 'fridge', category: 'Leftovers', shelf: 'top' },

  // --- Fridge: middle shelf (vegetables) ---
  { keywords: ['bell pepper', 'capsicum', 'onion', 'tomato', 'spinach', 'carrot', 'cucumber', 'cabbage', 'garlic', 'ginger', 'potato', 'broccoli', 'lettuce', 'zucchini', 'cauliflower', 'peas'], location: 'fridge', category: 'Vegetables', shelf: 'middle' },

  // --- Fridge: bottom shelf (fruits & drinks) ---
  { keywords: ['apple', 'banana', 'orange', 'grape', 'mango', 'berry', 'berries', 'lemon', 'lime', 'juice', 'soda', 'drink'], location: 'fridge', category: 'Fruits & Drinks', shelf: 'bottom' },

  // --- Pantry: spices ---
  { keywords: ['garam masala', 'turmeric', 'red chili powder', 'chili powder', 'chilli powder', 'cumin', 'coriander powder', 'mustard seed', 'cardamom', 'cinnamon', 'clove', 'bay leaf', 'spice'], location: 'pantry', category: 'Spices', shelf: null },

  // --- Pantry: lentils/beans ---
  { keywords: ['chana dal', 'chana', 'rajma', 'toor dal', 'moong dal', 'urad dal', 'dal', 'lentil', 'kidney bean', 'black bean', 'bean'], location: 'pantry', category: 'Lentils & Beans', shelf: null },

  // --- Pantry: grains ---
  { keywords: ['rice', 'pasta', 'noodle', 'oats', 'quinoa', 'bread'], location: 'pantry', category: 'Grains', shelf: null },

  // --- Pantry: baking ---
  { keywords: ['flour', 'baking soda', 'baking powder', 'yeast', 'vanilla extract'], location: 'pantry', category: 'Baking', shelf: null },

  // --- Pantry: canned/jar ---
  { keywords: ['sauce', 'canned', 'can of', 'jar', 'tomato paste', 'tikka masala'], location: 'pantry', category: 'Canned & Jarred', shelf: null },

  // --- Pantry: snacks ---
  { keywords: ['chip', 'cookie', 'cracker', 'nuts', 'granola', 'popcorn', 'snack'], location: 'pantry', category: 'Snacks', shelf: null },
]

/**
 * Guess { location, category, shelf } for a free-typed item name.
 * Falls back to pantry / "Other" when nothing matches.
 */
export function guessItemMeta(name) {
  const lower = name.toLowerCase().trim()
  for (const rule of KEYWORD_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) {
      return { location: rule.location, category: rule.category, shelf: rule.shelf }
    }
  }
  return { location: 'pantry', category: 'Other', shelf: null }
}

export const FRIDGE_SHELVES = [
  { id: 'top', label: 'Top Shelf', hint: 'Dairy & Leftovers' },
  { id: 'middle', label: 'Middle Shelf', hint: 'Vegetables' },
  { id: 'bottom', label: 'Bottom Shelf', hint: 'Fruits & Drinks' },
  { id: 'door', label: 'Door Shelf', hint: 'Sauces & Condiments' },
]

export const PANTRY_CATEGORIES = [
  'Grains',
  'Lentils & Beans',
  'Spices',
  'Baking',
  'Canned & Jarred',
  'Snacks',
  'Other',
]
