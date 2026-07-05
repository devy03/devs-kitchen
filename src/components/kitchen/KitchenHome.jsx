import { useMemo } from 'react'
import RealisticKitchenScene from './RealisticKitchenScene'
import { useInventory } from '../../context/InventoryContext'
import { useSettings } from '../../context/SettingsContext'
import { RECIPES } from '../../data/recipes'
import { matchAllRecipes } from '../../utils/recipeMatcher'
import { isNearExpiry } from '../../utils/expiry'

export default function KitchenHome({ onNavigate }) {
  const { inventory, fridgeItems, pantryItems } = useInventory()
  const { settings } = useSettings()

  const expiringSoon = useMemo(
    () => fridgeItems.filter((i) => isNearExpiry(i.expiryDate)),
    [fridgeItems],
  )

  const readyRecipeCount = useMemo(() => {
    const matches = matchAllRecipes(RECIPES, inventory, settings)
    return matches.filter((m) => m.matchPercent >= 60).length
  }, [inventory, settings])

  const alertText = expiringSoon.length > 0 ? `${expiringSoon.length} expiring` : null

  return (
    <div className="mx-auto max-w-6xl px-2 pb-40 pt-4 sm:px-4 sm:pt-6">
      <RealisticKitchenScene
        onNavigate={onNavigate}
        fridgeCount={fridgeItems.length}
        pantryCount={pantryItems.length}
        readyRecipeCount={readyRecipeCount}
        alertText={alertText}
      />
    </div>
  )
}
