import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ToastProvider } from './context/ToastContext'
import { SettingsProvider } from './context/SettingsContext'
import { InventoryProvider } from './context/InventoryContext'
import { ShoppingListProvider } from './context/ShoppingListContext'
import NavBar from './components/layout/NavBar'
import ToastContainer from './components/common/ToastContainer'
import AICommandBar from './components/commandbar/AICommandBar'
import KitchenHome from './components/kitchen/KitchenHome'
import FridgeView from './components/fridge/FridgeView'
import PantryView from './components/pantry/PantryView'
import RecipesView from './components/recipes/RecipesView'
import ShoppingListView from './components/shopping/ShoppingListView'
import SettingsView from './components/settings/SettingsView'

const VIEWS = {
  kitchen: KitchenHome,
  fridge: FridgeView,
  pantry: PantryView,
  recipes: RecipesView,
  shopping: ShoppingListView,
  settings: SettingsView,
}

// TODO(firebase): once auth is wired up, this is where you'd gate rendering
// on an authenticated user and pass their uid down to the providers below.
function AppShell() {
  const [view, setView] = useState('kitchen')
  const ActiveView = VIEWS[view] || KitchenHome

  return (
    <div className="min-h-screen">
      <NavBar current={view} onNavigate={setView} />

      <AnimatePresence mode="wait">
        <motion.main
          key={view}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.2 }}
        >
          <ActiveView onNavigate={setView} />
        </motion.main>
      </AnimatePresence>

      <ToastContainer />
      <AICommandBar />
    </div>
  )
}

export default function App() {
  return (
    <ToastProvider>
      <SettingsProvider>
        <InventoryProvider>
          <ShoppingListProvider>
            <AppShell />
          </ShoppingListProvider>
        </InventoryProvider>
      </SettingsProvider>
    </ToastProvider>
  )
}
