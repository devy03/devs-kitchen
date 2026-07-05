import { motion } from 'framer-motion'
import { Trash2 } from 'lucide-react'
import { getItemEmoji } from '../../utils/emoji'
import ExpiryBadge from './ExpiryBadge'

export default function ItemCard({ item, onRemove }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9, y: 8 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.15 } }}
      whileHover={{ y: -3 }}
      transition={{ type: 'spring', damping: 22, stiffness: 320 }}
      className="card-cozy group relative flex flex-col gap-2 p-4"
    >
      <button
        onClick={() => onRemove(item.id)}
        className="absolute right-2.5 top-2.5 rounded-full p-1.5 text-cocoa-400 opacity-0 transition hover:bg-tomato-100 hover:text-tomato-400 group-hover:opacity-100 active:scale-90"
        aria-label={`Remove ${item.name}`}
      >
        <Trash2 size={15} />
      </button>

      <div className="flex items-start gap-3">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-cream-200 text-2xl">
          {getItemEmoji(item.name)}
        </div>
        <div className="min-w-0 pr-6">
          <p className="truncate font-display font-semibold text-cocoa-800">{item.name}</p>
          <p className="text-sm text-cocoa-500">
            {item.quantity} {item.unit}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5">
        <span className="tag-pill">{item.category}</span>
        <ExpiryBadge expiryDate={item.expiryDate} />
      </div>
    </motion.div>
  )
}
