const DAY_MS = 24 * 60 * 60 * 1000
export const NEAR_EXPIRY_THRESHOLD_DAYS = 3

function startOfDay(date) {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

export function getDaysUntilExpiry(expiryDate, today = new Date()) {
  if (!expiryDate) return null
  const diff = startOfDay(expiryDate) - startOfDay(today)
  return Math.round(diff / DAY_MS)
}

/**
 * Returns one of: 'none' | 'expired' | 'today' | 'soon' | 'fresh'
 */
export function getExpiryStatus(expiryDate, today = new Date()) {
  const days = getDaysUntilExpiry(expiryDate, today)
  if (days === null) return 'none'
  if (days < 0) return 'expired'
  if (days === 0) return 'today'
  if (days <= NEAR_EXPIRY_THRESHOLD_DAYS) return 'soon'
  return 'fresh'
}

export function getExpiryLabel(expiryDate, today = new Date()) {
  const status = getExpiryStatus(expiryDate, today)
  const days = getDaysUntilExpiry(expiryDate, today)
  switch (status) {
    case 'none':
      return 'No expiry tracked'
    case 'expired':
      return `Expired ${Math.abs(days)}d ago`
    case 'today':
      return 'Use today'
    case 'soon':
      return `Use in ${days}d`
    default:
      return `Fresh · ${days}d left`
  }
}

export function isNearExpiry(expiryDate, today = new Date()) {
  const status = getExpiryStatus(expiryDate, today)
  return status === 'soon' || status === 'today'
}
