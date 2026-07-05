// Thin persistence layer. Everything in this app reads/writes through
// these two functions, so swapping localStorage for Firebase later only
// means changing this file (e.g. loadData -> getDoc, saveData -> setDoc)
// instead of touching every context/component that stores state.

export const STORAGE_KEYS = {
  inventory: 'kitchenquest.inventory',
  shoppingList: 'kitchenquest.shoppingList',
  settings: 'kitchenquest.settings',
  seeded: 'kitchenquest.seeded',
}

export function loadData(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // localStorage can throw in private-browsing/storage-full situations;
    // failing silently is fine since state still lives in memory for the session.
  }
}

// TODO(firebase): replace loadData/saveData bodies with Firestore reads/writes,
// e.g. loadData -> `await getDoc(doc(db, 'users', uid, 'kitchen', key))`
// and saveData -> `await setDoc(doc(db, 'users', uid, 'kitchen', key), value)`.
// Keeping the same function signatures means contexts don't need to change.
