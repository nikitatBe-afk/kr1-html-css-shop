import { useEffect, useState } from 'react'

export function useSavedState(key, initial, restore) {
  const [value, setValue] = useState(() => {
    try {
      const raw = localStorage.getItem(key)
      return raw ? restore(JSON.parse(raw)) : initial
    } catch {
      return initial
    }
  })
  useEffect(() => {
    try {
      const json = JSON.stringify(value)
      if (json === JSON.stringify(initial)) localStorage.removeItem(key)
      else localStorage.setItem(key, json)
    } catch {
      // При запрете localStorage состояние остаётся доступным в текущей вкладке.
    }
  }, [key, value, initial])
  return [value, setValue]
}
