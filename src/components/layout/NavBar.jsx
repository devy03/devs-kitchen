import { motion } from 'framer-motion'
import { Home, Refrigerator, Package, ChefHat, ShoppingCart, Settings, UtensilsCrossed } from 'lucide-react'

const TABS = [
  { id: 'kitchen', label: 'Kitchen', Icon: Home },
  { id: 'fridge', label: 'Fridge', Icon: Refrigerator },
  { id: 'pantry', label: 'Pantry', Icon: Package },
  { id: 'recipes', label: 'Recipes', Icon: ChefHat },
  { id: 'shopping', label: 'Shopping List', Icon: ShoppingCart },
  { id: 'settings', label: 'Settings', Icon: Settings },
]

export default function NavBar({ current, onNavigate }) {
  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.06] bg-cream-50/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3 sm:px-6">
        <button
          onClick={() => onNavigate('kitchen')}
          className="flex shrink-0 items-center gap-2.5 font-display text-base font-bold text-cocoa-800"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-terracotta-400 to-terracotta-600 text-white shadow-softer">
            <UtensilsCrossed size={16} strokeWidth={2.25} />
          </span>
          <span className="hidden sm:inline">Dev's Kitchen</span>
        </button>

        <nav className="flex flex-1 items-center gap-1 overflow-x-auto scrollbar-none">
          {TABS.map(({ id, label, Icon }) => {
            const active = current === id
            return (
              <button
                key={id}
                onClick={() => onNavigate(id)}
                className={`relative flex shrink-0 items-center gap-1.5 rounded-full px-3.5 py-2 text-sm font-semibold transition-colors ${
                  active ? 'text-white' : 'text-cocoa-500 hover:bg-white/[0.05] hover:text-cocoa-700'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-full bg-gradient-to-b from-terracotta-500 to-terracotta-600 shadow-glow"
                    transition={{ type: 'spring', damping: 24, stiffness: 300 }}
                  />
                )}
                <Icon size={16} className="relative z-10" />
                <span className="relative z-10 hidden md:inline">{label}</span>
              </button>
            )
          })}
        </nav>
      </div>
    </header>
  )
}
