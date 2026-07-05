// A deliberately simple, rule-based "AI" command parser. It never calls out
// to a real model — it just recognizes a handful of everyday phrasings
// ("add X", "remove X", "I used half the X") well enough for a demo.
// Swap this out for a real LLM call later without touching callers, since
// it only needs to keep returning the same { intent, items, locationOverride } shape.

const NUMBER_WORDS = {
  a: 1,
  an: 1,
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
  half: 0.5,
  some: 1,
  few: 2,
  couple: 2,
}

function singularize(text) {
  if (text.endsWith('ies') && text.length > 4) return text.slice(0, -3) + 'y'
  if (text.endsWith('oes') && text.length > 4) return text.slice(0, -2)
  if (text.endsWith('s') && !text.endsWith('ss') && text.length > 3) return text.slice(0, -1)
  return text
}

function splitItemPhrases(text) {
  return text
    .split(/,|\band\b/gi)
    .map((s) => s.trim())
    .filter(Boolean)
}

function parseItemPhrase(phrase) {
  let text = phrase.trim().toLowerCase().replace(/^the\s+/, '')
  let quantity = null
  let fraction = null

  const halfMatch = text.match(/^half\s+(?:of\s+)?(?:the\s+)?(.+)$/)
  if (halfMatch) {
    fraction = 0.5
    text = halfMatch[1]
  } else {
    const match = text.match(/^(\d+(?:\.\d+)?|[a-z]+)\s+(.+)$/)
    if (match) {
      const qtyToken = match[1]
      const rest = match[2]
      const numeric = parseFloat(qtyToken)
      if (!isNaN(numeric)) {
        quantity = numeric
        text = rest
      } else if (NUMBER_WORDS[qtyToken] !== undefined) {
        quantity = NUMBER_WORDS[qtyToken]
        text = rest
      }
    }
  }

  const name = singularize(text.trim())
  return { name, quantity, fraction }
}

/**
 * Parses free text into a structured command.
 * intent: 'add' | 'remove' | 'adjust' | 'unknown'
 *   - add: bring new items into inventory
 *   - remove: item is completely gone (deleted from inventory)
 *   - adjust: partial usage (reduce quantity, remove if it hits zero)
 */
export function parseCommand(rawText) {
  let text = (rawText || '').trim()
  if (!text) return { intent: 'unknown', items: [], locationOverride: null, raw: rawText }

  let lower = text.toLowerCase()

  let locationOverride = null
  const locMatch = lower.match(/\bto\s+(?:the\s+)?(fridge|freezer|pantry|counter)\b/)
  if (locMatch) {
    locationOverride = locMatch[1]
    text = text.replace(new RegExp(`\\s*to\\s+(the\\s+)?${locMatch[1]}\\b`, 'i'), '')
    lower = text.toLowerCase()
  }

  let intent
  let body

  if (/\bused up\b/i.test(lower) || /\bran out of\b/i.test(lower) || /\bno more\b/i.test(lower)) {
    intent = 'remove'
    body = text.replace(/\bused up\b/i, '').replace(/\bran out of\b/i, '').replace(/\bno more\b/i, '')
  } else if (/^(remove|delete)\b/i.test(text)) {
    intent = 'remove'
    body = text.replace(/^(remove|delete)\b/i, '')
  } else if (/^(i\s+)?(used|use)\b/i.test(text)) {
    intent = 'adjust'
    body = text.replace(/^(i\s+)?(used|use)\b/i, '')
  } else if (/^(i\s+(bought|got)|add|got|bought|buy)\b/i.test(text)) {
    intent = 'add'
    body = text.replace(/^(i\s+(bought|got)|add|got|bought|buy)\b/i, '')
  } else {
    intent = 'add'
    body = text
  }

  const items = splitItemPhrases(body).map(parseItemPhrase).filter((i) => i.name)

  return { intent, items, locationOverride, raw: rawText }
}
