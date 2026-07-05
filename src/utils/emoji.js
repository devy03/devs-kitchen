const EMOJI_RULES = [
  { keywords: ['paneer', 'cheese'], emoji: '🧀' },
  { keywords: ['milk'], emoji: '🥛' },
  { keywords: ['yogurt', 'yoghurt', 'curd'], emoji: '🥣' },
  { keywords: ['butter', 'ghee'], emoji: '🧈' },
  { keywords: ['cream'], emoji: '🥛' },
  { keywords: ['egg'], emoji: '🥚' },
  { keywords: ['leftover'], emoji: '🍱' },
  { keywords: ['bell pepper', 'capsicum'], emoji: '🫑' },
  { keywords: ['onion'], emoji: '🧅' },
  { keywords: ['tomato'], emoji: '🍅' },
  { keywords: ['potato'], emoji: '🥔' },
  { keywords: ['garlic'], emoji: '🧄' },
  { keywords: ['ginger'], emoji: '🫚' },
  { keywords: ['carrot'], emoji: '🥕' },
  { keywords: ['cucumber'], emoji: '🥒' },
  { keywords: ['spinach', 'lettuce', 'cabbage', 'broccoli', 'cauliflower'], emoji: '🥬' },
  { keywords: ['apple'], emoji: '🍎' },
  { keywords: ['banana'], emoji: '🍌' },
  { keywords: ['orange'], emoji: '🍊' },
  { keywords: ['lemon', 'lime'], emoji: '🍋' },
  { keywords: ['mango'], emoji: '🥭' },
  { keywords: ['grape', 'berry', 'berries'], emoji: '🍇' },
  { keywords: ['juice', 'soda', 'drink'], emoji: '🧃' },
  { keywords: ['ketchup', 'mayo', 'mustard', 'pickle', 'sauce'], emoji: '🍯' },
  { keywords: ['rice'], emoji: '🍚' },
  { keywords: ['pasta', 'noodle'], emoji: '🍝' },
  { keywords: ['bread'], emoji: '🍞' },
  { keywords: ['dal', 'lentil', 'chana', 'rajma', 'bean'], emoji: '🫘' },
  { keywords: ['flour'], emoji: '🌾' },
  { keywords: ['masala', 'turmeric', 'chili', 'chilli', 'cumin', 'coriander', 'spice', 'cardamom', 'cinnamon', 'clove'], emoji: '🌶️' },
  { keywords: ['chip', 'cookie', 'cracker', 'nuts', 'snack', 'popcorn', 'granola'], emoji: '🍿' },
]

export function getItemEmoji(name) {
  const lower = (name || '').toLowerCase()
  for (const rule of EMOJI_RULES) {
    if (rule.keywords.some((kw) => lower.includes(kw))) return rule.emoji
  }
  return '🍽️'
}
