import { useEffect, useState } from 'react'
import { getProducts, getProductById } from '../api/productsApi'

// undefined — весь каталог, строка — один товар, null — запрос не нужен.
export function useProducts(id) {
  const [attempt, setAttempt] = useState(0)
  const [result, setResult] = useState(null)
  useEffect(() => {
    if (id === null) return
    const controller = new AbortController()
    const { signal } = controller
    const promise = id === undefined ? getProducts(signal) : getProductById(id, signal)
    promise.then(data => {
      if (!signal.aborted) setResult({ id, attempt, data })
    }).catch(error => {
      if (!signal.aborted) setResult({ id, attempt, error })
    })
    return () => controller.abort()
  }, [id, attempt])

  if (id === null) return { data: null }
  const ready = result?.id === id && result?.attempt === attempt
  return { ...(ready && result), loading: !ready, retry: () => setAttempt(n => n + 1) }
}
