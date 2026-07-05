// Staples are ingredients we assume most kitchens keep on hand.
// They're never shown as "missing" on a recipe — instead they're
// broken out into their own "Assumed staples" group so the user
// knows they were assumed rather than actually tracked.
export const COMMON_STAPLES = [
  'salt',
  'black pepper',
  'oil',
  'butter',
  'ghee',
  'sugar',
  'water',
  'garlic',
  'ginger',
  'rice',
  'flour',
]

export const INDIAN_STAPLES = [
  'turmeric',
  'red chili powder',
  'garam masala',
  'cumin',
  'coriander powder',
  'ginger-garlic paste',
]

export function getActiveStaples(settings) {
  const staples = []
  if (settings.commonStaples) staples.push(...COMMON_STAPLES)
  if (settings.indianStaples) staples.push(...INDIAN_STAPLES)
  return staples
}
