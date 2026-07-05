import { AnimatePresence } from 'framer-motion'
import ItemCard from './ItemCard'

export default function ItemSection({ title, hint, items, onRemove, emptyText = 'Nothing here yet.' }) {
  return (
    <section className="mb-8">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="font-display text-lg font-semibold text-cocoa-800">{title}</h3>
        {hint && <span className="text-xs font-semibold uppercase tracking-wide text-cocoa-400">{hint}</span>}
      </div>

      {items.length === 0 ? (
        <div className="rounded-cozy border border-dashed border-white/10 bg-cream-50/40 p-6 text-center text-sm text-cocoa-400">
          {emptyText}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <ItemCard key={item.id} item={item} onRemove={onRemove} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </section>
  )
}
