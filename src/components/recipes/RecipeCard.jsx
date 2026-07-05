import { motion } from 'framer-motion'
import { Clock, Flame, Thermometer, Wind, Salad, CheckCircle2, ShoppingCart, Sprout } from 'lucide-react'

const METHOD_ICONS = {
  stove: Flame,
  oven: Thermometer,
  'air fryer': Wind,
  grill: Flame,
  'no-cook': Salad,
}

function matchTier(percent) {
  if (percent >= 80) return { bg: 'bg-sage-100', text: 'text-sage-300' }
  if (percent >= 50) return { bg: 'bg-butter-100', text: 'text-butter-400' }
  return { bg: 'bg-tomato-100', text: 'text-tomato-400' }
}

export default function RecipeCard({ matchResult, onView, delay = 0 }) {
  const { recipe, have, assumed, missing, matchPercent, expiringCount } = matchResult
  const MethodIcon = METHOD_ICONS[recipe.method] || Flame
  const tier = matchTier(matchPercent)

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: Math.min(delay, 0.4), type: 'spring', damping: 22, stiffness: 260 }}
      whileHover={{ y: -4 }}
      className="card-cozy flex flex-col gap-3 p-5"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-semibold leading-tight text-cocoa-800">{recipe.name}</h3>
          <p className="text-xs font-semibold uppercase tracking-wide text-cocoa-400">{recipe.cuisine}</p>
        </div>
        <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full ${tier.bg} font-display text-sm font-bold ${tier.text}`}>
          {matchPercent}%
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3 text-sm text-cocoa-500">
        <span className="inline-flex items-center gap-1"><Clock size={14} /> {recipe.cookTime} min</span>
        <span className="inline-flex items-center gap-1"><MethodIcon size={14} /> {recipe.method}</span>
        <span>{recipe.difficulty}</span>
      </div>

      <div className="flex flex-wrap gap-1.5">
        {recipe.tags.slice(0, 4).map((tag) => (
          <span key={tag} className="tag-pill">{tag}</span>
        ))}
        {expiringCount > 0 && (
          <span className="inline-flex items-center gap-1 rounded-full bg-butter-100 px-2.5 py-1 text-xs font-semibold text-butter-500">
            <Sprout size={12} /> use soon
          </span>
        )}
      </div>

      <div className="flex items-center gap-4 border-t border-white/[0.06] pt-3 text-xs font-semibold text-cocoa-500">
        <span className="inline-flex items-center gap-1 text-sage-300"><CheckCircle2 size={14} /> {have.length} have</span>
        <span className="inline-flex items-center gap-1 text-cocoa-400">🧂 {assumed.length} assumed</span>
        <span className="inline-flex items-center gap-1 text-tomato-400"><ShoppingCart size={14} /> {missing.length} missing</span>
      </div>

      <button onClick={() => onView(matchResult)} className="btn-primary mt-1 w-full">
        View Recipe
      </button>
    </motion.div>
  )
}
