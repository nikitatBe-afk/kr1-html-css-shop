import { finalPrice } from './catalog.js'

export function restoreCart(saved) {
  return Object.fromEntries(Object.entries(saved).filter(([id, count]) =>
    /^[1-9]\d*$/.test(id) && Number.isSafeInteger(count) && count > 0
  ))
}

export function changeCount(cart, id, amount) {
  const next = { ...cart }
  const count = (cart[id] || 0) + amount
  if (count > 0) next[id] = count
  else delete next[id]
  return next
}

export function cartTotal(items) {
  return items.reduce((total, p) => total + Math.round(finalPrice(p) * 100) * p.count, 0) / 100
}
