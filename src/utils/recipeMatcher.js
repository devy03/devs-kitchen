import { getActiveStaples } from '../data/staples'
import { isNearExpiry } from './expiry'

function findInventoryMatch(ingredientName, inventory) {
  const target = ingredientName.toLowerCase()
  return inventory.find((item) => {
    const itemName = item.name.toLowerCase()
    return itemName.includes(target) || target.includes(itemName)
  })
}

function isStapleIngredient(ingredientName, stapleSet) {
  const target = ingredientName.toLowerCase()
  return stapleSet.some((staple) => target.includes(staple) || staple.includes(target))
}

function classifyIngredient(ingredientName, inventory, stapleSet) {
  const matchedItem = findInventoryMatch(ingredientName, inventory)
  if (matchedItem) return { status: 'have', matchedItem }
  if (isStapleIngredient(ingredientName, stapleSet)) return { status: 'assumed' }
  return { status: 'missing' }
}

/**
 * Scores one recipe against the current inventory + settings.
 * Returns the ingredient breakdown plus a 0-100 match percentage and a
 * sortScore that also factors in a small bonus for using near-expiry items.
 */
export function matchRecipe(recipe, inventory, settings) {
  const stapleSet = getActiveStaples(settings)
  const have = []
  const assumed = []
  const missing = []
  let expiringCount = 0

  for (const ingredient of recipe.ingredients) {
    const result = classifyIngredient(ingredient.name, inventory, stapleSet)
    if (result.status === 'have') {
      have.push({ ...ingredient, matchedItem: result.matchedItem })
      if (isNearExpiry(result.matchedItem.expiryDate)) expiringCount += 1
    } else if (result.status === 'assumed') {
      assumed.push(ingredient)
    } else {
      missing.push(ingredient)
    }
  }

  const total = recipe.ingredients.length || 1
  const matchPercent = Math.round(((have.length + assumed.length) / total) * 100)
  const expiryBonus = expiringCount * 5
  const sortScore = matchPercent + expiryBonus

  return { recipe, have, assumed, missing, matchPercent, expiringCount, sortScore }
}

export function isRecipeAllowed(recipe, settings) {
  if (settings.dietaryPreference === 'vegetarian' && !recipe.tags.includes('vegetarian')) return false
  if (settings.dietaryPreference === 'vegan' && !recipe.tags.includes('vegan')) return false
  if (settings.maxCookTime && recipe.cookTime > settings.maxCookTime) return false
  if (
    recipe.method !== 'no-cook' &&
    Array.isArray(settings.cookingMethods) &&
    settings.cookingMethods.length > 0 &&
    !settings.cookingMethods.includes(recipe.method)
  ) {
    return false
  }
  return true
}

export function matchAllRecipes(recipes, inventory, settings) {
  return recipes
    .filter((recipe) => isRecipeAllowed(recipe, settings))
    .map((recipe) => matchRecipe(recipe, inventory, settings))
    .sort((a, b) => b.sortScore - a.sortScore)
}
