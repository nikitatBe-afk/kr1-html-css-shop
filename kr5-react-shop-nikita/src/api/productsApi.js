const endpoint = import.meta.env.VITE_PRODUCTS_API_URL?.trim().replace(/\/+$/, '')
const file = import.meta.env.BASE_URL + 'products.json'

async function request(url, signal, detail = false) {
  const response = await fetch(url, { signal })
  if (detail && response.status === 404) return null
  if (!response.ok) throw new Error('HTTP ' + response.status)
  return response.json()
}

function checkProduct(p) {
  if (!Number.isSafeInteger(p?.id) || p.id < 1 || typeof p.title !== 'string'
      || !Number.isFinite(p.price) || p.price < 0 || !Number.isFinite(p.discountPercent)
      || p.discountPercent < 0 || p.discountPercent > 100 || typeof p.isAvailable !== 'boolean'
      || typeof p.image !== 'string' || typeof p.category !== 'string'
      || typeof p.description !== 'string' || !Number.isFinite(p.rating)) {
    throw new Error('Ошибка в данных товара')
  }
  return p
}

export async function getProducts(signal) {
  const rows = await request(endpoint || file, signal)
  if (!Array.isArray(rows)) throw new Error('Ожидался список товаров')
  return rows.map(checkProduct)
}

export async function getProductById(id, signal) {
  if (!/^[1-9]\d*$/.test(id)) return null
  if (endpoint) {
    const row = await request(endpoint + '/' + id, signal, true)
    return row === null ? null : checkProduct(row)
  }
  return (await getProducts(signal)).find(p => p.id === Number(id)) ?? null
}
